param([int]$Port = 8080, [switch]$NoBrowser)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = New-Object System.Net.HttpListener
$prefix = "http://127.0.0.1:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "uimaven.art local server running at $prefix" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop."

if (-not $NoBrowser) {
    Start-Process "${prefix}home/"
}

$mimeTypes = @{
    '.html'  = 'text/html; charset=utf-8'
    '.js'    = 'application/javascript; charset=utf-8'
    '.css'   = 'text/css; charset=utf-8'
    '.svg'   = 'image/svg+xml'
    '.png'   = 'image/png'
    '.webp'  = 'image/webp'
    '.jpg'   = 'image/jpeg'
    '.jpeg'  = 'image/jpeg'
    '.ico'   = 'image/x-icon'
    '.pdf'   = 'application/pdf'
    '.txt'   = 'text/plain; charset=utf-8'
    '.json'  = 'application/json; charset=utf-8'
    '.woff2' = 'font/woff2'
    '.mp4'   = 'video/mp4'
}

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response

        $rawPath = [Uri]::UnescapeDataString($req.Url.AbsolutePath)
        $rel = $rawPath.TrimStart('/').Replace('/', '\')
        $target = if ([string]::IsNullOrEmpty($rel)) { Join-Path $root 'index.html' } else { Join-Path $root $rel }

        if ((Test-Path $target -PathType Container)) {
            $indexFile = Join-Path $target 'index.html'
            if (Test-Path $indexFile -PathType Leaf) {
                $target = $indexFile
            }
        }

        if (-not (Test-Path $target -PathType Leaf)) {
            $res.StatusCode = 404
            $notFound = Join-Path $root '404.html'
            if (Test-Path $notFound -PathType Leaf) {
                $bytes = [System.IO.File]::ReadAllBytes($notFound)
                $res.ContentType = 'text/html; charset=utf-8'
                $res.ContentLength64 = $bytes.Length
                if ($req.HttpMethod -ne 'HEAD') {
                    $res.OutputStream.Write($bytes, 0, $bytes.Length)
                }
            }
            $res.Close()
            continue
        }

        $ext = [System.IO.Path]::GetExtension($target).ToLowerInvariant()
        $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
        $bytes = [System.IO.File]::ReadAllBytes($target)

        # Serve real MIME type if a generated .webp file contains PNG bytes
        if ($ext -eq '.webp' -and $bytes.Length -ge 4 -and $bytes[0] -eq 0x89 -and $bytes[1] -eq 0x50) {
            $contentType = 'image/png'
        }

        $res.StatusCode = 200
        $res.ContentType = $contentType
        $res.AddHeader('Cache-Control', 'no-cache')
        $res.ContentLength64 = $bytes.Length
        if ($req.HttpMethod -ne 'HEAD') {
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        $res.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
