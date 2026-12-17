import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMarchePublique = defineObject({
  apiName: "MarchePublique",
  displayName: "Public Procurement Contract",
  pluralDisplayName: "Public Procurement Contracts",
  description: "A public-sector procurement contract (marché public) governed under the Code des Marchés Publics, including base amount and amendment tracking.",
  primaryKeyPropertyApiName: "marcheId",
  titlePropertyApiName: "marcheId",
  implementsInterfaces: interfaceMapping,
  properties: {
    marcheId: str(),
    objetMarche: str(),
    montantBase: dbl(),
    dateSignature: ts(),
    typeMarche: str(),
    estAmendable: bool(),
    entiteId: str(),
    registreId: str(),
    controleId: str(),
    statutId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAvenantMarche = defineObject({
  apiName: "AvenantMarche",
  displayName: "Contract Amendment",
  pluralDisplayName: "Contract Amendments",
  description: "An avenant (contract amendment) under Article 53 of the Code des Marchés Publics, with value-ceiling validation against 20% of the base marché amount.",
  primaryKeyPropertyApiName: "avenantId",
  titlePropertyApiName: "avenantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    avenantId: str(),
    montantAvenant: dbl(),
    dateAvenant: ts(),
    justification: str(),
    sousPlafond: bool(),
    marcheId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEntiteJuridique = defineObject({
  apiName: "EntiteJuridique",
  displayName: "Legal Entity",
  pluralDisplayName: "Legal Entitys",
  description: "A business or legal entity participating in public procurement, registered under Mauritania's national framework (not OHADA).",
  primaryKeyPropertyApiName: "entiteId",
  titlePropertyApiName: "entiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entiteId: str(),
    raisonSociale: str(),
    nif: str(),
    dateEnregistrement: ts(),
    estEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistreArmp = defineObject({
  apiName: "RegistreArmp",
  displayName: "ARMP Procurement Registry Entry",
  pluralDisplayName: "ARMP Procurement Registry Entrys",
  description: "A registry entry maintained by ARMP (Autorité de Régulation des Marchés Publics) tracking procurement procedures and compliance status.",
  primaryKeyPropertyApiName: "registreId",
  titlePropertyApiName: "registreId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registreId: str(),
    numeroProcedure: str(),
    dateOuverture: ts(),
    dateCloture: ts(),
    statutProcedure: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutJuridique = defineObject({
  apiName: "StatutJuridique",
  displayName: "Legal Statute Record",
  pluralDisplayName: "Legal Statute Records",
  description: "A statutory reference record from the Code des Marchés Publics or related legislation, used as a compliance authority.",
  primaryKeyPropertyApiName: "statutId",
  titlePropertyApiName: "statutId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statutId: str(),
    referenceLegale: str(),
    journalOfficiel: str(),
    dateEntreeEnVigueur: ts(),
    estAbroge: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objControleCncmp = defineObject({
  apiName: "ControleCncmp",
  displayName: "CNCMP Control Record",
  pluralDisplayName: "CNCMP Control Records",
  description: "An a priori or a posteriori control record issued by CNCMP (Commission Nationale de Contrôle des Marchés Publics) under the Prime Minister's oversight.",
  primaryKeyPropertyApiName: "controleId",
  titlePropertyApiName: "controleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    controleId: str(),
    typeControle: str(),
    dateControle: ts(),
    resultatControle: str(),
    observations: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMarcheAvenant = defineLink({
  apiName: "marcheAvenant",
  one: {
    object: objMarchePublique,
    metadata: {
      apiName: "avenants",
      displayName: "avenants",
      pluralDisplayName: "avenants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvenantMarche,
    metadata: {
      apiName: "marche",
      displayName: "marche",
      pluralDisplayName: "marche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "marcheId",
});

export const linkEntiteParticipeMarche = defineLink({
  apiName: "entiteParticipeMarche",
  one: {
    object: objEntiteJuridique,
    metadata: {
      apiName: "marches",
      displayName: "marches",
      pluralDisplayName: "marches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarchePublique,
    metadata: {
      apiName: "entite",
      displayName: "entite",
      pluralDisplayName: "entite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entiteId",
});

export const linkRegistreCouvreMarche = defineLink({
  apiName: "registreCouvreMarche",
  one: {
    object: objRegistreArmp,
    metadata: {
      apiName: "marches",
      displayName: "marches",
      pluralDisplayName: "marches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarchePublique,
    metadata: {
      apiName: "registre",
      displayName: "registre",
      pluralDisplayName: "registre",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registreId",
});

export const linkControlePorteSurMarche = defineLink({
  apiName: "controlePorteSurMarche",
  one: {
    object: objControleCncmp,
    metadata: {
      apiName: "marches",
      displayName: "marches",
      pluralDisplayName: "marches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarchePublique,
    metadata: {
      apiName: "controle",
      displayName: "controle",
      pluralDisplayName: "controle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "controleId",
});

export const linkStatutReguleMarche = defineLink({
  apiName: "statutReguleMarche",
  one: {
    object: objStatutJuridique,
    metadata: {
      apiName: "marches",
      displayName: "marches",
      pluralDisplayName: "marches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarchePublique,
    metadata: {
      apiName: "statut",
      displayName: "statut",
      pluralDisplayName: "statut",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statutId",
});

export const actionVerifierPlafondAvenant = defineCreateObjectAction({
  objectType: objAvenantMarche,
  apiName: "verifier-plafond-avenant",
  displayName: "Verify Amendment Value Ceiling",
  description: "Validates that an avenant amount does not exceed 20% of the base marché amount per Article 53 of the Code des Marchés Publics.",
  status: "active",
  parameterConfiguration: {
    avenantId: reqStr(),
    montantAvenant: reqDbl(),
    dateAvenant: reqTs(),
    justification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnregistrerNifEntite = defineCreateObjectAction({
  objectType: objEntiteJuridique,
  apiName: "enregistrer-nif-entite",
  displayName: "Register NIF for Legal Entity",
  description: "Records a new NIF (Numéro d'Identification Fiscale) issued by DGI for a legal entity participating in public procurement.",
  status: "active",
  parameterConfiguration: {
    entiteId: reqStr(),
    raisonSociale: reqStr(),
    nif: reqStr(),
    dateEnregistrement: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOuvrirProcedureRegistre = defineCreateObjectAction({
  objectType: objRegistreArmp,
  apiName: "ouvrir-procedure-registre",
  displayName: "Open ARMP Procurement Procedure",
  description: "Creates a new procurement procedure entry in the ARMP registry with an opening date and initial status.",
  status: "active",
  parameterConfiguration: {
    registreId: reqStr(),
    numeroProcedure: reqStr(),
    dateOuverture: reqTs(),
    dateCloture: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloturerProcedureRegistre = defineCreateObjectAction({
  objectType: objRegistreArmp,
  apiName: "cloturer-procedure-registre",
  displayName: "Close ARMP Procurement Procedure",
  description: "Closes an open procurement procedure in the ARMP registry, recording the closure date and final status.",
  status: "active",
  parameterConfiguration: {
    registreId: reqStr(),
    numeroProcedure: reqStr(),
    dateOuverture: reqTs(),
    dateCloture: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmettreControleCncmp = defineCreateObjectAction({
  objectType: objControleCncmp,
  apiName: "emettre-controle-cncmp",
  displayName: "Issue CNCMP Control Record",
  description: "Creates an a priori or a posteriori control record by CNCMP for a given procurement contract.",
  status: "active",
  parameterConfiguration: {
    controleId: reqStr(),
    typeControle: reqStr(),
    dateControle: reqTs(),
    resultatControle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
