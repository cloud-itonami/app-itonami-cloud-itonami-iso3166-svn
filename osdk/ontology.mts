import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-svn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPonudnik = defineObject({
  apiName: "Ponudnik",
  displayName: "Bidder (Ponudnik)",
  pluralDisplayName: "Bidder (Ponudnik)s",
  description: "An already-incorporated operator registered on e-JN (Elektronsko javno naročanje) as a bidder (ponudnik) for public procurement tenders in Slovenia.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ponudnikName: str(),
    davcnaStevilka: str(),
    registracijaDatum: ts(),
    aktivnaUzavetitev: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJavnaNarocba = defineObject({
  apiName: "JavnaNarocba",
  displayName: "Public Procurement Procedure (Javna naročba)",
  pluralDisplayName: "Public Procurement Procedure (Javna naročba)s",
  description: "A public procurement procedure initiated under the Zakon o javnem naročanju (Public Procurement Act) and conducted through the e-JN electronic tender portal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postopekNaziv: str(),
    objavaDatum: ts(),
    predvidenaVrednost: dbl(),
    postopekTip: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZakonObligation = defineObject({
  apiName: "ZakonObligation",
  displayName: "Statutory Obligation (Zakonska obveznost)",
  pluralDisplayName: "Statutory Obligation (Zakonska obveznost)s",
  description: "A legal obligation derived from Slovenian statutes such as ZSInv (Zakon o spodbujanju investicij) or ZJN (Zakon o javnem naročanju), tracked as a compliance requirement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zakonSkupina: str(),
    clenStevilka: str(),
    obveznostOpis: str(),
    veljaOd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFdiObvestilo = defineObject({
  apiName: "FdiObvestilo",
  displayName: "FDI Notification (Fdi obvestilo)",
  pluralDisplayName: "FDI Notification (Fdi obvestilo)s",
  description: "A foreign direct investment notification filed under ZSInv amended provisions implementing EU Regulation 2019/452, flagged when a mandatory filing is missing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    investitorDrzava: str(),
    investicijaZnesek: dbl(),
    obvestiloOddano: bool(),
    oddanoDatum: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevizijaPostopek = defineObject({
  apiName: "RevizijaPostopek",
  displayName: "Procurement Review Procedure (Revizijski postopek)",
  pluralDisplayName: "Procurement Review Procedure (Revizijski postopek)s",
  description: "A review procedure before the Državna revizijska komisija (DKOM) challenging the legality of a procurement award.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revizijaVlagatelj: str(),
    revizijaOddana: ts(),
    revizijaSklep: str(),
    revizijaOdprta: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditZapis = defineObject({
  apiName: "AuditZapis",
  displayName: "Audit Ledger Entry (Auditni zapis)",
  pluralDisplayName: "Audit Ledger Entry (Auditni zapis)s",
  description: "An immutable audit-ledger entry recording a compliance-relevant event in the market-entry lifecycle, required by the blueprint's audit-ledger technology mandate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dogodekTip: str(),
    zapisCas: ts(),
    zapisUdelezenec: str(),
    zapisVerifikacija: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPonudnikParticipatesInNarocba = defineLink({
  apiName: "ponudnikParticipatesInNarocba",
  one: {
    object: objPonudnik,
    metadata: {
      apiName: "narocbe",
      displayName: "narocbe",
      pluralDisplayName: "narocbe",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJavnaNarocba,
    metadata: {
      apiName: "ponudnik",
      displayName: "ponudnik",
      pluralDisplayName: "ponudnik",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNarocbaZahtevaZakon = defineLink({
  apiName: "narocbaZahtevaZakon",
  one: {
    object: objJavnaNarocba,
    metadata: {
      apiName: "obveznosti",
      displayName: "obveznosti",
      pluralDisplayName: "obveznosti",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZakonObligation,
    metadata: {
      apiName: "narocba",
      displayName: "narocba",
      pluralDisplayName: "narocba",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPonudnikPodjaObvestilo = defineLink({
  apiName: "ponudnikPodjaObvestilo",
  one: {
    object: objPonudnik,
    metadata: {
      apiName: "obvestila",
      displayName: "obvestila",
      pluralDisplayName: "obvestila",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFdiObvestilo,
    metadata: {
      apiName: "ponudnik",
      displayName: "ponudnik",
      pluralDisplayName: "ponudnik",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNarocbaPovzbljeRevizijo = defineLink({
  apiName: "narocbaPovzbljeRevizijo",
  one: {
    object: objJavnaNarocba,
    metadata: {
      apiName: "revizije",
      displayName: "revizije",
      pluralDisplayName: "revizije",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevizijaPostopek,
    metadata: {
      apiName: "narocba",
      displayName: "narocba",
      pluralDisplayName: "narocba",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevizijaZabeleziZapis = defineLink({
  apiName: "revizijaZabeleziZapis",
  one: {
    object: objRevizijaPostopek,
    metadata: {
      apiName: "zapisi",
      displayName: "zapisi",
      pluralDisplayName: "zapisi",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditZapis,
    metadata: {
      apiName: "revizija",
      displayName: "revizija",
      pluralDisplayName: "revizija",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPonudnikEjn = defineCreateObjectAction({
  objectType: objPonudnik,
  apiName: "register-ponudnik-ejn",
  displayName: "Register Bidder on e-JN",
  description: "Registers a new already-incorporated operator as a bidder (ponudnik) on the e-JN electronic tender portal, validating the davčna številka and activating the registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ponudnikName: reqStr(),
    davcnaStevilka: reqStr(),
    registracijaDatum: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishJavnaNarocba = defineCreateObjectAction({
  objectType: objJavnaNarocba,
  apiName: "publish-javna-narocba",
  displayName: "Publish Procurement Notice",
  description: "Publishes a new public procurement procedure on e-JN, linking it to the applicable Zakon o javnem naročanju obligations and setting the objavaDatum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postopekNaziv: reqStr(),
    objavaDatum: reqTs(),
    predvidenaVrednost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileFdiObvestilo = defineCreateObjectAction({
  objectType: objFdiObvestilo,
  apiName: "file-fdi-obvestilo",
  displayName: "File FDI Notification",
  description: "Files a foreign direct investment notification under ZSInv amended provisions implementing EU Regulation 2019/452, or flags a missing filing as fdi-notification-missing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    investitorDrzava: reqStr(),
    investicijaZnesek: reqDbl(),
    obvestiloOddano: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenRevizijaPostopek = defineCreateObjectAction({
  objectType: objRevizijaPostopek,
  apiName: "open-revizija-postopek",
  displayName: "Open Review Procedure",
  description: "Initiates a procurement review procedure before the Državna revizijska komisija (DKOM) challenging a procurement award, recording the revizijaOddana timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revizijaVlagatelj: reqStr(),
    revizijaOddana: reqTs(),
    revizijaSklep: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditZapis = defineCreateObjectAction({
  objectType: objAuditZapis,
  apiName: "append-audit-zapis",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording a compliance-relevant event, satisfying the blueprint's audit-ledger technology requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dogodekTip: reqStr(),
    zapisCas: reqTs(),
    zapisUdelezenec: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
