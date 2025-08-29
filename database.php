<?php

function executeSQLCommand($sqlCommand) {
    $hostname = "sci-mysql.lboro.ac.uk";
    $dbname = "coa123edb";
    $username = "coa123edb";
    $password = "E4XujVcLcNPhwfBjx-";

    try {
        $dsn = "mysql:host=$hostname;dbname=$dbname";
        $pdo = new PDO($dsn, $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $stmt = $pdo->query($sqlCommand);

        if (strpos(strtoupper($sqlCommand), "SELECT") === 0) {
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } else {
            return $stmt->rowCount();
        }
    } catch (PDOException $e) {
        return ["error" => "Failed to connect to server: " . $e->getMessage()];
    }
}


$sqlCommand = null;
$whichFunction = isset($_GET["callFunction"]) ? $_GET["callFunction"] : "";

if ($whichFunction == "getClinics") {
    $sqlCommand = "SELECT * FROM clinics";
} elseif ($whichFunction == "getSpecialities") {
    $sqlCommand = "SELECT * FROM specialities";
} elseif (str_starts_with($whichFunction, "specificClinic")) {
    $sqlCommand = "SELECT DISTINCT clinic_id FROM consultants WHERE speciality_id = " . substr($whichFunction, -1);
} elseif (str_starts_with($whichFunction, "calenderAvalible")) {
    $parts = explode("-", $whichFunction);
    $values = array_map("intval", array_slice($parts, 1));
    $sqlCommand = "SELECT DISTINCT `weekday` FROM `consultant_schedule` INNER JOIN `consultants` ON `consultant_schedule`.`consultant_id`=`consultants`.`id` WHERE speciality_id = " . (String)$values[0] . " AND clinic_id = " . (String)$values[1] . " ORDER BY `weekday`";
} elseif (str_starts_with($whichFunction, "doctorSearch")) {
    $parts = explode("-", $whichFunction);
    $values = array_map("intval", array_slice($parts, 1));
    $sqlCommand =  "SELECT * FROM `consultant_schedule` INNER JOIN `consultants` ON `consultant_schedule`.`consultant_id`=`consultants`.`id` WHERE speciality_id = " . (String)$values[0] . " AND clinic_id = " . (String)$values[1] ." AND weekday = " . (String)$values[2];
} elseif (str_starts_with($whichFunction, "singleDoctorReviews")) {
    $sqlCommand = "SELECT c.name, r.feedback, r.score, r.recommend FROM reviews r JOIN consultants c ON r.consultant_id = c.id JOIN ( SELECT consultant_id, MAX(id) AS latest_review_id FROM reviews GROUP BY consultant_id ) latest ON r.id = latest.latest_review_id";
} elseif (str_starts_with($whichFunction, "allDoctorReviews")) {
    $sqlCommand = "SELECT c.name, r.feedback, r.score, r.recommend FROM reviews r JOIN consultants c ON r.consultant_id = c.id";
} elseif (str_starts_with($whichFunction, "doctorNames")) {
    $sqlCommand = "SELECT name FROM consultants";
}else {
    $userData = ["error" => null];
}



if ($sqlCommand != null){
    $userData = executeSQLCommand($sqlCommand);
}

echo json_encode($userData);

// test function commands
/*
$whichFunction = "doctorScores-all";

//$sqlCommand = "SELECT DISTINCT clinic_id FROM consultants WHERE speciality_id = " . substr($whichFunction, -1);
//$sqlCommand = "SELECT * FROM specialities";
$parts = explode("-", $whichFunction);

// Remove the first part and convert the rest to integers
$values = array_map("intval", array_slice($parts, 1));
//$sqlCommand =  "SELECT * FROM `consultant_schedule` INNER JOIN `consultants` ON `consultant_schedule`.`consultant_id`=`consultants`.`id` WHERE speciality_id = " . (String)$values[0] . " AND clinic_id = " . (String)$values[1] ." AND weekday = " . (String)$values[2];
$sqlCommand = "SELECT c.name, r.feedback, r.score, r.recommend FROM reviews r JOIN consultants c ON r.consultant_id = c.id JOIN ( SELECT consultant_id, MAX(id) AS latest_review_id FROM reviews GROUP BY consultant_id ) latest ON r.id = latest.latest_review_id";

echo "<pre>";
print_r($sqlCommand);
echo "</pre>";

$result = executeSQLCommand($sqlCommand);

echo "<pre>";
print_r($result);
echo "</pre>";

//$sqlCommand = "SELECT DISTINCT clinic_id FROM consultants WHERE speciality_id = " . substr($whichFunction, -1);

//$result = executeSQLCommand($sqlCommand);

echo "<pre>";
print_r($parts);
echo "</pre>";
*/
?>
