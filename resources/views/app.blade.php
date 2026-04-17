<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>{{ config('app.name', 'Plant Garden Store') }}</title>
    
    <!-- Scripts -->
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    
    <!-- CSRF Token -->
    @inertiaHead
</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>
