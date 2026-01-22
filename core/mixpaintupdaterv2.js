/**
 * Module: MixPaintUpdaterV2
 * Original ID: 51048
 * Exports: MixPaintUpdaterV2
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintUpdaterV2 = void 0;
const i = o(39078);
t.MixPaintUpdaterV2 = class {

    updateFromPaintData(e, t, o) {

        e.loadMigrationData(t, o)
    }
updateFromDump(e, t, o) {

    e.load(t, o)
}
postUpdateFloorplan(e) {

    this._migrateMaterial(e)
}
_migrateMaterial(e) {

    HSCore.Util.Version.isEarlierThan(e.getMeta().version, "0.4")  &&  e.forEachMaterial((e => {

        e = i.MaterialUtil.migrateMaterial(e)
    }));
const t = new Set;
e.forEachMaterial((e => {

    e.paintData  &&  e.paintData.mixpaint ? e = i.MaterialUtil.migrateMaterialWithMixPaintEntity(e) : e.mixpaint  &&  i.MaterialUtil.fixMaterialWithSamePatternIssue(e, t)
})),
e.forEachMaterial((e => {

    i.MaterialUtil.migrateSeamMaterial(e)
}))
}
}
}
