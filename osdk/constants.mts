export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mrt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mauritaniemarchespublics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mrt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mauritania Public Procurement & Market-Entry Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Mauritania's public-sector market-entry and procurement compliance regime under the Code des Marchés Publics (Loi n° 2021-024), covering ARMP/CNCMP oversight, NIF tax registration, and co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mauritanie-marches-publics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarchePublique": "marcheId",
  "AvenantMarche": "avenantId",
  "EntiteJuridique": "entiteId",
  "RegistreArmp": "registreId",
  "StatutJuridique": "statutId",
  "ControleCncmp": "controleId"
} as const;
export const ACTION_BINDINGS = {
  "verifier-plafond-avenant": {
    "objectType": "AvenantMarche",
    "primaryKey": "avenantId"
  },
  "enregistrer-nif-entite": {
    "objectType": "EntiteJuridique",
    "primaryKey": "entiteId"
  },
  "ouvrir-procedure-registre": {
    "objectType": "RegistreArmp",
    "primaryKey": "registreId"
  },
  "cloturer-procedure-registre": {
    "objectType": "RegistreArmp",
    "primaryKey": "registreId"
  },
  "emettre-controle-cncmp": {
    "objectType": "ControleCncmp",
    "primaryKey": "controleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
