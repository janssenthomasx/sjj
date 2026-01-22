/**
 * Module: FaceGroupUpdater
 * Original ID: 81846
 * Exports: FaceGroupUpdater
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceGroupUpdater = void 0;
const i = o(7513);
t.FaceGroupUpdater = class {

    static migrationFaceGroupIdMap(e, t) {

        let o = HSCore.Util.Version.isEarlierThan(t.version, "0.13") ? function (e) {

            return e  &&  e.replace(new RegExp("-", "gm"), ";
            ")  ||  ""
        }(e.faceGroupId) : e.faceGroupId  ||  "",
    i = e.faceGroupBoundMap;
    if (!t.migrateSkipMixpaint  &&  o) {

        const e = o.split(";
        ");
        let n = "";
        const r = {
        };
    e.forEach((e => {

        let o = e;
        t.migrateEntitiesMap  &&  t.migrateEntitiesMap.get(e)  &&  (o = t.migrateEntitiesMap.get(e).id), n = n + o + ";", r[o] = i[e]
    })),
o = n.substring(0, n.length - 1),
i = r
}
return e.faceGroupId = o,
e.faceGroupBoundMap = i,
e
}
static migrationConnectMode(e, t) {

    var o;
    let n;
    return n = HSCore.Util.Version.isEarlierThan(t.version, "1.1")  &&  e.faceGroupId ? i.FaceGroupConnectModeEnum.Manual : null  ! ==   (o = e.cm)  &&  void 0  ! ==   o ? o : i.FaceGroupConnectModeEnum.None,
    e.cm = n,
    e
}
}
}
