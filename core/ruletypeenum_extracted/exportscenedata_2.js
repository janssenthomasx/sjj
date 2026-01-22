/**
 * Module: ExportSceneData
 * Original ID: 86587
 * Exports: ExportSceneData
 */

function (e, t, o) {

    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExportSceneData = void 0;
const n = o(43988),
r = o(86918),
a = o(4464);
var s = HSCore.Logger;
class l {

    static getSceneDataAsync(e, t = !1, o = !1) {

        return i(this, void 0, void 0, (function* () {

            let i = yield l.getRenderSceneData(e);
            return i = yield l._fillMaterialDataAsync(i, t), o ? i : JSON.stringify(i)
        }))
}
static _collectGroups(e) {

    const t = new Map;
    return e.forEachGroup((e => {

        if (e instanceof HSCore.Model.Group  &&  e.seekId  &&  "none"  !=  e.seekId) {

            const o = e.members.map((e => e.id));
            t.set(e.id, {

                type: "standardModel",
                jid: e.seekId,
                members: o
            })
    }
})),
Array.from(t.values())
}
static _dealPanoConnectInfo(e) {

    e.forEach((e => {

        e.inDoors = e.inDoors.map((e => ({

            ID: e.ID
        }))), e.outDoors = e.outDoors.map((e => ({

        ID: e.ID
    })))
}))
}
static _designOpen(e, t) {

    return i(this, void 0, void 0, (function* () {

        if (t  &&  t.designData  &&  (yield e.openDocument(t.designData, t.designMeta, ""), t.pano)) return HSCore.Util.Pano.getPanosConnectors(t.pano)
    }))
}
static getRenderSceneData(e) {

    return i(this, void 0, void 0, (function* () {

        const t = HSCore.Doc.getDocManager(),
        o = t.activeDocument,
        i = yield l._designOpen(t, e);
        let c = e.parsedFgiResult;
        if (!c) {

            const e = yield t.geometryManager.getAllGraphicsDataAsync(!0, []);
            c = a.FgiParser.parseFgiData(e)
        }
    const {

        materialList: d,
        sceneRoom: h,
        furniture: u,
        mesh: g,
        material: p,
        doors: f,
        meshToRoomIdMap: m,
        skeletons: y
    } = c;
s.console.assert(Boolean(d), "invalid scene data"), i  &&  l._dealPanoConnectInfo(i);
let _ = [];
const {

    unitPos: C,
    unitQuat: S,
    unitScale: P
} = HSCore.Util.Transform.getUnitTransData(), E = o.scene, M = E.activeLayer, v = E.bound, b = v.left, T = v.left + v.width, x = v.top, I = v.top + v.height, w = E.getLayerAltitude(M), D = w + M.getHeight(), H = {

ref: "-1",
pos: Object.values(C),
rot: Object.values(S),
scale: Object.values(P),
room: h  ||  [],
boundingBox: {

    min: [b, w, -x],
    max: [T, D, -I]
}
};
H.room.forEach((e => {

    "non"   == =  e.type  &&  (e.type = "none")
}));
const O = [];
o.snapshots.forEach((e => {

    const t = e.camera,
    i = new THREE.Vector2;
    i.subVectors(new THREE.Vector2(t.target_x, t.target_y), new THREE.Vector2(t.x, t.y));
    const r = Math.tan(THREE.Math.degToRad(t.pitch)) * i.length(),
    a = t.z + r,
    s = new THREE.Vector3(t.target_x - t.x, t.target_y - t.y, a - t.z),
    l = (new THREE.Vector3).crossVectors(s, new THREE.Vector3(0, 0, 1)),
    c = (new THREE.Vector3).crossVectors(l, s);
    c.normalize();
    const d = o.renderOptions.currentTemplate.name,
    h = (0, n.getAutoSunLightAngles)(t, o, d);
    O.push({

        pos: [t.x, t.z, -t.y],
        target: [t.target_x, a, -t.target_y],
        up: [c.x, c.z, -c.y],
        near: t.near  ||  .1,
        far: t.far  ||  200,
        fov: t.horizontal_fov,
        name: "",
        thumbnail: e.thumbnail,
        sunLightAngles: h
    })
}));
const L = r.ExportLights.exportAliRenderParameters(o, e, g, m);
L.allLights  &&  (_ = _.concat(L.allLights));
const F = [];
Object.values(o.contents).forEach((e => {

    e.isFlagOn(HSCore.Model.ContentFlagEnum.uepointflag)  &&  F.push(e.id)
}));
const R = o.skybox,
A = {

    uid: o.designMetadata.get("designId"),
    jobid: "",
    design_version: o.designMetadata.get("designVersion")  ||  "",
    code_version: "0.12",
    north_vector: [0, 1, 0],
    furniture: u,
    mesh: g,
    material: p,
    lights: _,
    extension: {

        door: f,
        outdoor: "",
        pano: [],
        mini_map: {

            svg: void 0
        },
    perspective_view: {
    },
area: [],
panoconnect: i,
snapshots: O,
temperature: o.renderOptions.temperature,
skybox: HSCore.Util.Skybox.getSkyboxData(R),
vrayToUeContents: F
},
scene: H,
skeletons: y,
groups: l._collectGroups(o),
materialList: Array.from(d  ||  [])
};
if (e.isUsePengpai) {

    const e = o.designMetadata.get("pengpaiParams");
    e  &&  (A.extension.pengpaiParams = e)
}
return A
}))
}
static _fillMaterialDataAsync(e, t = !1) {

    return i(this, void 0, void 0, (function* () {

        const o = e.materialList;
        if (!o  ||  !o.length) return e;
        const i = t => {

            const o = new Map;
            for (const e in t) o.set(e, t[e]);
            e.material.forEach((e => {

                if (o.has(e.jid)) {

                    const t = o.get(e.jid);
                    t.renderpara  &&  (e.hsMaterialParameter = t.renderpara), t.contentType  &&  t.contentType._types  &&  (e.contentType = t.contentType._types, t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Paint)  &&  (e.colorMode = HSCore.Material.ColorModeEnum.color))
                }
            if ("string"  ==  typeof e.texture) {

                const t = e.texture.indexOf("?"); - 1  !=  t  &&  (e.texture = e.texture.substring(0, t))
            }
        if ("string"  ==  typeof e.normaltexture) {

            const t = e.normaltexture.indexOf("?"); - 1  !=  t  &&  (e.normaltexture = e.normaltexture.substring(0, t))
        }
}))
};
let n = {
};
try {

    if (t) {

        const e = [];
        for (let t = 0, i = o.length; t < i; t  +=  10) e.push(o.slice(t, t + 10));
        const t = e.map((e => HSCatalog.Manager.instance().getProductsBySeekIds(e, !0))),
        r = yield Promise.all(t);
        for (const e of r) Object.keys(e).forEach((t => {

            n[t] = e[t]
        }));
    i(n)
} else n = yield HSCatalog.Manager.instance().getProductsBySeekIds(o, !0), i(n)
} catch (e) {

s.console.error(e)
}
return e
}))
}
}
t.ExportSceneData = l
}
