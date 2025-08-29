<?php // getting api keys but only for this file

$keyFile = __DIR__ . '/keys.env';
if (!file_exists($keyFile)) {
    return;
}
$keyData = file($keyFile);
$KEY_ENV = [];

foreach ($keyData as $row) {
  if (trim($row) != ""){
    list($name, $key) = explode('=', $row, 2);
    $nameTrimed = trim($name);
    $keyTrimed = trim($key);
    $KEY_ENV[$nameTrimed] = $keyTrimed;
    putenv("$nameTrimed=$keyTrimed");
  }
}

$googleMapsAPIKey = $KEY_ENV['GOOGLE_MAPS_API_KEY'];
$googleMapsID = $KEY_ENV['GOOGLE_MAPS_ID'];

?>