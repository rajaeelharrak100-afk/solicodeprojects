# Vérification de l'environnement MySQL & Workbench

## 1. Informations du service Windows MySQL

- **Nom du SGBDR :** MySQL Server 8.4.13
- **Mode d'exécution :** Service Windows natif
- **Hôte :** localhost (127.0.0.1)
- **Nom de la machine :** RajaeElharrak
- **Port d'écoute :** 3306
- **Port d'administration :** 33062
- **Utilisateur administrateur :** root
- **Mot de passe configuré :** Configuré lors de l'installation
- **Client d'administration :** MySQL Workbench
- **Socket :** MySQL
- **Bind Address :** *
- **Server ID :** 1
- **Server UUID :** e598cad2-02c2-11f2-80c3-c74810772553
- **Architecture :** Win64

## 2. Requête de diagnostic exécutée

```sql
SELECT VERSION();
```

## 3. Résultat obtenu

```text
8.4.13
```

- Connexion établie avec succès depuis MySQL Workbench.
- Le serveur MySQL répond correctement aux requêtes SQL.
- Version installée : 8.4.13.

