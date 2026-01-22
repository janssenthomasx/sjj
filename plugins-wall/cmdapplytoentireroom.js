/**
 * Module: CmdApplyToEntireRoom
 * Original ID: 6231
 * Exports: CmdApplyToEntireRoom
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdApplyToEntireRoom = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = n(741826);
t.CmdApplyToEntireRoom = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t))._app = e.app,
        n._curContents = e.curContents,
        n._transManager = e.transManager,
        n._rmContents = [],
        n._rmCntHostsMap = new Map,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "_generateContents",
value: function(e, t, n) {

    var i = this._transManager.createRequest(HSFPConstants.RequestType.ApplyWallBoard, [{

            positions: e,
            dumpContext: t,
            app: this._app,
            basicContent: n,
            rmContents: this._rmContents,
            rmCntHostsMap: this._rmCntHostsMap
        }]);
this._transManager.commit(i)
}
}, {

key: "isConcaveConer",
value: function(e, t) {

    if (!e  ||  !t) return !1;
    var n = function(e) {

        var t = HSCore.Util.Geometry.getWallSideFaceProfile(e);
        if (t) {

            var n = GeLib.VectorUtils.toTHREEVector3(t.from);
            return GeLib.VectorUtils.toTHREEVector3(t.to).clone().sub(n).normalize()
        }
},
i = n(e),
a = n(t);
return !(!i  ||  !a)  &&  (new THREE.Vector3).crossVectors(i, a).z < 0
}
}, {

key: "onExecute",
value: function() {

    var e = this._curContents[0],
    t = this._curContents[0].getHost();
    if (t  &&  t instanceof HSCore.Model.Face  &&  t.surfaceObj.surface.isPlane()) {

        var n = t.getMaster();
        if (n instanceof HSCore.Model.Wall  ||  n instanceof HSCore.Model.NCustomizedStructure) {

            var i = this._getFaceFloorPath(t),
            a = d.getContentHostRoom(e);
            if (a  &&  a instanceof HSCore.Model.Floor) {

                var o = e.getHost().id,
                r = [{

                        point: i.end,
                        isWallBoardPoint: !1
                    }, {

                    point: i.start,
                    isWallBoardPoint: !1
                }],
        l = (new THREE.Vector3).subVectors(r[1].point, r[0].point).normalize(),
        s = t.surfaceObj.getNormal().normalize(),
        c = {

            data: {
            },
        materialsData: new Map,
        statesData: {
        },
    constraintsData: new Map,
    productsMap: new Map
},
u = e.dump(void 0, !0, c);
c.basicContentData = u;
var p = e.XLength * e.XScale,
g = e.YLength * e.YScale,
h = e.ZLength * e.ZScale + e.z,
f = [],
m = void 0,
v = void 0,
y = void 0,
A = HSApp.App.getApp().geometryManager.getFaceRoomInfo(a).wallFaces.faces;
for (var C in A)
if (A[C] instanceof HSCore.Model.Face) {

    var S, w;
    if (!(m = A[C]).surfaceObj.surface.isPlane()) continue;
    var _ = m.getMaster();
    if (!(_ instanceof HSCore.Model.Wall  ||  _ instanceof HSCore.Model.NCustomizedStructure)) continue;
    var M = this._getFaceFloorPath(m),
    b = m.id   == =  o ? d.getWallBoardPaths(u, l, p) : [],
    P = [{

            point: M.end,
            isWallBoardPoint: !1
        }, {

        point: M.start,
        isWallBoardPoint: !1
    }],
x = (new THREE.Vector3).subVectors(P[1].point, P[0].point).normalize();
m.id   == =  o ? d.clearOtherWallBoards(m.contents, e.id, P, x, this._rmContents, this._rmCntHostsMap) : d.clearAllWallBoards(m.contents, P, x, this._rmContents, this._rmCntHostsMap);
var E = (new THREE.Vector3).copy(l).dot(x),
k = THREE.Math.radToDeg(Math.acos(parseFloat(E).toFixed(7)));
k = (new THREE.Vector3).copy(s).dot(x) > 0 ? -k : k, k  +=  e.ZRotation;
var H = m.surfaceObj.getNormal().normalize(),
T = (new THREE.Vector3).copy(H).multiplyScalar(g / 2),
I = d.getOpeningPaths(m, g, h, P);
v = null   == =  (S = m.faceInfo)  ||  void 0   == =  S ? void 0 : S.next, y = null   == =  (w = m.faceInfo)  ||  void 0   == =  w ? void 0 : w.prev;
var R = [{

        point: (new THREE.Vector3).addVectors(P[0].point, T  ||  new THREE.Vector3),
        isWallBoardPoint: !1,
        isConcaveConer: this.isConcaveConer(y, m),
        isWallPoint: !0
    }, {

    point: (new THREE.Vector3).addVectors(P[1].point, T  ||  new THREE.Vector3),
    isWallBoardPoint: !1,
    isConcaveConer: this.isConcaveConer(m, v),
    isWallPoint: !0
}],
F = d.createPathSegments({

    innerPaths: R,
    contentPaths: b,
    openingPaths: I,
    customizedModelPaths: []
}, T  ||  new THREE.Vector3, k, x)  ||  [];
F = d.segmentsFliter(F);
var L = d.creatContentPositions(F, p, x, m);
m.id   == =  o  &&  L  &&  (L = d.duplicatePositionRm(L, new THREE.Vector3(e.x, e.y, e.z), R, p)), f = f.concat(L)
}
f.forEach((function(t) {

    t  &&  (t.position.z = e.z)
})), this._generateContents(f, c, e), e.dirty()
}
}
}
}
}, {

key: "_getFaceFloorPath",
value: function(e) {

    var t = e.wirePath.outer.filter((function(e) {

        return HSMath.Plane.XOY().containsPoint(e.getStartPt())  &&  HSMath.Plane.XOY().containsPoint(e.getEndPt())
    }));
if (0  ! ==   t.length) {

    var n = t[0].getStartPt(),
    i = t[t.length - 1].getEndPt(),
    a = n.distanceTo(i);
    return {

        start: n,
        end: i,
        faceWidth: a
    }
}
}
}])
}(HSApp.Cmd.Command)
}
