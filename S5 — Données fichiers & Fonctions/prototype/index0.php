
<?php

require_once "functions.php";

// Personal information
$name = "Rajae";
$email = "your-email@example.com";

// Skills
$skills = [
    [
        "name" => "HTML",
        "description" => "Creating the structure of web pages."
    ],
    [
        "name" => "CSS",
        "description" => "Adding colors, styles and layouts."
    ],
    [
        "name" => "JavaScript",
        "description" => "Learning how to make websites interactive."
    ],
    [
        "name" => "Git & GitHub",
        "description" => "Managing and saving my projects."
    ]
];

// Load projects from JSON
$projects = getProjects();

// Display the template
require_once "index-template0.php";

?>
