
<?php

// Read projects from JSON file
function getProjects() {

    $file = __DIR__ . "/projects.json";

    if (!file_exists($file)) {
        return [];
    }

    $data = file_get_contents($file);

    if ($data === false) {
        return [];
    }

    $projects = json_decode($data, true);

    if (!is_array($projects)) {
        return [];
    }

    return $projects;
}


// Get the project label
function getProjectLabel($featured) {

    if ($featured) {
        return "Featured Project";
    }

    return "Personal Project";
}

?>
