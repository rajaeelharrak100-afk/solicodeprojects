<?php 
function getProjects() {
    $file = __DIR__ . "projects/projects.json";
    if (!file_exists($file)) {
        return[];
    }

    $data = file_get_contents($file);
    if ($data === false) {
        return[];
    }

    $projects = json_decode($data,true);
    if(!is_array($projects)) {
        return[];
    }
    return $projects;

}


function getProjectsLabel($featured) {
    if ($featured) {
        return "Featured Projects";
    }
    return "Personal Projects";

}
?>