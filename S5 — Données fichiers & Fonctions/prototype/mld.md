
# MLD - Portfolio

## PROFIL (
    id_profil PK,
    nom,
    email,
    description
)

## COMPETENCE (
    id_competence PK,
    nom,
    description,
    id_profil FK
)

## PROJET (
    id_projet PK,
    nom,
    description,
    featured,
    id_profil FK
)

## TECHNOLOGIE (
    id_technologie PK,
    nom
)

## PROJET_TECHNOLOGIE (
    id_projet PK, FK,
    id_technologie PK, FK
)

## LES RELATIONS (
  PROFIL (1,N) COMPETENCE

PROFIL (1,N) PROJET

PROJET (N,N) TECHNOLOGIE
)