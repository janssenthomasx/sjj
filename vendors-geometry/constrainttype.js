/**
 * Module: ConstraintType
 * Original ID: 288839
 * Exports: ConstraintType, RegionType, BaseRegionType
 */

(e, t) => {

    "use strict";
    var n,
    o,
    r;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintType = t.RegionType = t.BaseRegionType = void 0,
function(e) {

    e.Sofa = "Sofa",
    e.Armoire = "Armoire",
    e.Curtain = "Curtain",
    e.Shower = "Shower",
    e.CeilingAttached = "CeilingAttached",
    e.Table = "Table"
}(n  ||  (t.BaseRegionType = n = {
})),
function(e) {

    e.Bed = "Bed",
    e.TV = "TV",
    e.ArmoireGeneric = "Armoire_Generic",
    e.ArmoireCorner = "Armoire_Corner",
    e.ArmoireSide = "Armoire_Side",
    e.ArmoireUnClassified = "Armoire_UnClassified",
    e.TableDining = "Table_Dining",
    e.TableDesk = "Table_Desk",
    e.TableDresser = "Table_Dresser",
    e.TableBar = "Table_Bar",
    e.TableUnknown = "Table_Unknown",
    e.CurtainGeneric = "Curtain_Generic",
    e.CurtainSingle = "Curtain_Single",
    e.BackgroundWall = "Backgroundwall",
    e.SofaSingle = "Sofa_Single",
    e.SofaMultiple = "Sofa_Multiple",
    e.SofaLShape = "Sofa_LShape",
    e.SofaUShape = "Sofa_UShape",
    e.Chair = "Chair",
    e.Drinking = "Drinking",
    e.Toilet = "Toilet",
    e.ShowerHead = "Shower_Head",
    e.ShowerRegion = "Shower_Region",
    e.ShowerScreen = "Shower_Screen",
    e.Basin = "Basin",
    e.Washer = "Washer",
    e.Rug = "Rug",
    e.Clothes = "Clothes",
    e.FloorLight = "FloorLight",
    e.Socket = "Socket",
    e.Plants = "Plants",
    e.CeilingAttachedGeneric = "CeilingAttached_Generic",
    e.CeilingAttachedLight = "CeilingAttached_Light",
    e.UnClassified = "UnClassified"
}(o  ||  (t.RegionType = o = {
})),
function(e) {

    e.distanceAsIs = "distance",
    e.distanceSpecified = "fixed",
    e.alignStart = "alignStart",
    e.alignEnd = "alignEnd",
    e.alignCenter = "alignCenter",
    e.alignAsIs = "alignAsIs",
    e.justifyStart = "justifyStart",
    e.justifyEnd = "justifyEnd",
    e.justifyCenter = "justifyCenter",
    e.justifyAsIs = "justifyAsIs",
    e.host = "host"
}(r  ||  (t.ConstraintType = r = {
}))
}
