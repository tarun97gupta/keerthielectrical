param([int]$Port = 5500, [int]$MaxConcurrency = 16)

$root = $PSScriptRoot
$rootWithSep = $root.TrimEnd('\') + '\'
$socket = New-Object System.Net.Sockets.Socket(
    [System.Net.Sockets.AddressFamily]::InterNetworkV6,
    [System.Net.Sockets.SocketType]::Stream,
    [System.Net.Sockets.ProtocolType]::Tcp
)
$socket.DualMode = $true
$socket.Bind((New-Object System.Net.IPEndPoint([System.Net.IPAddress]::IPv6Any, $Port)))
$socket.Listen(100)
Write-Host "Serving $root at http://localhost:$Port/ and on the LAN at port $Port (up to $MaxConcurrency concurrent requests)"

$mime = @{
    ".html" = "text/html"; ".css" = "text/css"; ".js" = "application/javascript"
    ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"
    ".gif" = "image/gif"; ".svg" = "image/svg+xml"; ".ico" = "image/x-icon"
    ".json" = "application/json"; ".webp" = "image/webp"
}

$handler = {
    param($clientSocket, $root, $rootWithSep, $mime)

    function Send-Response($stream, [int]$statusCode, [string]$statusText, [string]$contentType, [byte[]]$body) {
        $headerText = "HTTP/1.1 $statusCode $statusText`r`nContent-Type: $contentType`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)
        $stream.Write($headerBytes, 0, $headerBytes.Length)
        if ($body.Length -gt 0) { $stream.Write($body, 0, $body.Length) }
        $stream.Flush()
    }

    try {
        $stream = New-Object System.Net.Sockets.NetworkStream($clientSocket, $true)
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII)
        $requestLine = $reader.ReadLine()
        while (-not [string]::IsNullOrEmpty($reader.ReadLine())) {} # consume headers

        if ($requestLine -match '^\s*(GET|HEAD)\s+(\S+)\s+HTTP') {
            $rawPath = $matches[2]
            $path = [System.Uri]::UnescapeDataString($rawPath.Split('?')[0])
            if ($path -eq "/") { $path = "/index.html" }
            $filePath = Join-Path $root ($path.TrimStart("/"))
            $full = [System.IO.Path]::GetFullPath($filePath)

            if (-not $full.StartsWith($rootWithSep, [System.StringComparison]::OrdinalIgnoreCase)) {
                Send-Response $stream 403 "Forbidden" "text/plain" ([System.Text.Encoding]::UTF8.GetBytes("403 Forbidden"))
            } elseif (Test-Path $full -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($full).ToLower()
                $contentType = $mime[$ext]
                if (-not $contentType) { $contentType = "application/octet-stream" }
                $bytes = [System.IO.File]::ReadAllBytes($full)
                Send-Response $stream 200 "OK" $contentType $bytes
            } else {
                $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $path")
                Send-Response $stream 404 "Not Found" "text/plain" $notFound
            }
        }
    } catch {
    } finally {
        $clientSocket.Close()
    }
}

$pool = [runspacefactory]::CreateRunspacePool(1, $MaxConcurrency)
$pool.Open()
$inFlight = New-Object System.Collections.Generic.List[object]

while ($true) {
    $clientSocket = $socket.Accept()

    $ps = [powershell]::Create()
    $ps.RunspacePool = $pool
    [void]$ps.AddScript($handler).AddArgument($clientSocket).AddArgument($root).AddArgument($rootWithSep).AddArgument($mime)
    $asyncResult = $ps.BeginInvoke()
    $inFlight.Add(@{ PS = $ps; Handle = $asyncResult })

    # Reap completed requests so the list doesn't grow unbounded.
    for ($i = $inFlight.Count - 1; $i -ge 0; $i--) {
        if ($inFlight[$i].Handle.IsCompleted) {
            try { $inFlight[$i].PS.EndInvoke($inFlight[$i].Handle) } catch {}
            $inFlight[$i].PS.Dispose()
            $inFlight.RemoveAt($i)
        }
    }
}
