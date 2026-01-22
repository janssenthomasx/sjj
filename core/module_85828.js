/**
 * Module: module_85828
 * Original ID: 85828
 */

(e, t, o) => {

    "use strict";

    function i(e, t) {

        var o = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var i = Object.getOwnPropertySymbols(e);
            t  &&  (i = i.filter((function (t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        o.push.apply(o, i)
    }
return o
}

function n(e, t, o) {

    return (t = function (e) {

        var t = function (e, t) {

            if ("object"  !=  typeof e  ||  !e) return e;
            var o = e[Symbol.toPrimitive];
            if (void 0  ! ==   o) {

                var i = o.call(e, "string");
                if ("object"  !=  typeof i) return i;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
        return String(e)
    }(e);
return "symbol"  ==  typeof t ? t : t + ""
}(t)) in e ? Object.defineProperty(e, t, {

value: o,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = o,
e
}
o.r(t),
o.d(t, {

    Transaction: () => r
}),
o(10501),
o(68396),
o(4155),
o(60537),
o(26551),
o(53209),
o(42020),
o(89090),
o(61227),
o(77805),
o(4968),
o(38776),
o(24567),
o(85492);
const r = {

    _saveEntityToDump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
        if (t.dumps[e.ID]) return;
        e.dump(void 0, o, t).forEach((o => {

            o.id   == =  e.id  &&  e instanceof HSCore.Model.CustomizedModel  &&  (o.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(e.webCADDocument)), t.dumps[o.id] = o
        }));
    const i = function (e) {

        HSCore.Util.Entity.saveMetadata(e, t.productsMap)
    },
n = e => {

    if (i(e), e.children)
    for (const t of Object.values(e.children)) n(t)
},
r = t.statesMap,
a = t.constraintMap,
s = function (e) {

    HSCore.Util.State.collectStates(e, (e => {

        r[e.id] = e
    }), this),
HSCore.Util.Constraint.collectConstraints(e, (e => {

    a[e.id] = e
}), this)
},
l = function (e) {

    e  &&  e.patterns  &&  Object.values(e.patterns).forEach((e => {

        i(e), e.forEachChild((e => i(e))), s(e)
    }))
};
if (e instanceof HSCore.Model.Content) {

    const t = e;
    if (n(t), t.forEachContent(i), t instanceof HSCore.Model.PAssembly) s(t);
    else if (t instanceof HSCore.Model.CustomizedModel) {

        for (const [e, o] of t.faceMaterials) l(o);
        t instanceof HSCore.Model.Obstacle  &&  t.forEachMolding((e => {

            i(e)
        }))
} else if (t instanceof HSCore.Model.Opening) {

const e = t.getPocket();
e  &&  i(e),
t.forEachFace((e => {

    l(e.material)
}))
} else t instanceof HSCore.Model.Group  &&  t.members.forEach((e => {

i(e)
}))
} else e instanceof HSCore.Model.Face ? (l(e.material), e.forEachMolding((e => {

i(e)
}))) : e instanceof HSCore.Model.Wall  ||  e instanceof HSCore.Model.Slab ? e.forEachFace((e => {

l(e.material), e.forEachMolding((e => {

    i(e)
}))
})) : e instanceof HSCore.Material.Material  &&  l(e);
this._collectChildrenEntities(e, t, o)
},
_collectChildrenEntities(e, t, o) {

    t.entities[e.ID] = e,
    o  &&  Object.values(e.children).forEach((e => {

        this._collectChildrenEntities(e, t, o)
    }), this)
},
_restoreEntityFromDump(e, t, o) {

    if (!t) return;
    const i = {
    };
for (const t in e.parents) i[t] = e.parents[t];
HSCore.Model.Entity.loadFromDump(t, o, !0);
const n = {
};
if (t.p  &&  t.p.forEach((t => {

    const o = i[t]  ||  HSCore.Doc.getDocManager().activeDocument.getEntityById(t);
    o  &&  (o.addChild(e), n[o.id] = o)
})), e.restoreParents(n), t.webCADDocument) {

const i = o.entities[e.id];
i.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(t.webCADDocument),
i.webCADDocument  &&  delete i.webCADDocument.cachedID,
i.signalWebCADDocChanged.dispatch(),
i.dirtyGeometry()
}
},
saveEntitiesToData(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
t.dumps  ||  (t.dumps = {
}),
t.entities  ||  (t.entities = {
}),
t.productsMap  ||  (t.productsMap = new Map),
t.materialsData  ||  (t.materialsData = new Map),
t.statesMap  ||  (t.statesMap = {
}),
t.constraintMap  ||  (t.constraintMap = {
});
const i = {
};
if (o.reserveOldEntities)
for (const e in t.entities) i[e] = t.entities[e];
if (e.forEach((e => {

    if (!e) return;
    let i = !0;
    o.shallowDumps  &&  o.shallowDumps.includes(e)  &&  (i = !1), this._saveEntityToDump(e, t, i)
}), this), o.reserveOldEntities) {

t.entities = i;
for (let o = 0; o < e.length; o++) t.entities[e[o].id] = e[o]
}
const n = new Map;
for (const [e, o] of t.productsMap) o instanceof HSCatalog.Meta ? n.set(e, o.clone()) : n.set(e, _.cloneDeep(o));
if (t.productsMap = n, !t.associations  &&  !o.skipAssociations) {

    const e = HSCore.Doc.getDocManager().associationManager.saveToData();
    t.associations = e
}
return t
},
restoreEntitiesFromData(e, t) {

    const o = {

        restore: !0,
        invalidIds: []
    };
o.entities = function (e) {

    for (var t = 1; t < arguments.length; t++) {

        var o = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? i(Object(o), !0).forEach((function (t) {

        n(e, t, o[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : i(Object(o)).forEach((function (t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t))
}))
}
return e
}({
}, t.entities),
o.data = t.dumps,
o.productsMap = t.productsMap,
o.materialsData = t.materialsData,
o.materials = new Map,
o.states = t.statesMap,
o.constraints = t.constraintMap,
o.invalidIds = [],
o.duringRestore = !0,
o.dispatchEvent = !0,
e.forEach((e => {

    e  &&  (e instanceof HSCore.Model.Layer  ||  e instanceof HSCore.Model.Scene  ||  HSCore.Doc.getDocManager().activeDocument.scene.forEachLayer((e => {

        o.entities[e.id] = e
    })), this._restoreEntityFromDump(e, t.dumps[e.ID], o))
}), this),
Object.values(o.entities).forEach((e => {

    e instanceof HSCore.Model.Content  &&  o.data[e.id]  &&  e.dirtyPosition()
}), this),
t.associations  &&  HSCore.Doc.getDocManager().associationManager.restoreFromData(t.associations)
},
saveEntityToData(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
this.saveEntitiesToData(Array.isArray(e) ? e : [e], t, o)
},
restoreEntityFromData(e, t) {

    Array.isArray(e) ? this.restoreEntitiesFromData(e, t) : this.restoreEntitiesFromData([e], t)
},
saveFloorplanTop(e, t) {

    r.saveRoomsToData(e, t),
    r.saveNgWallsToData(e, t),
    r.savePAssembliesToData(e, t),
    r.saveContentsToData(e, t),
    r.saveLightsToData(e, t)
},
restoreFloorplanTop(e, t, o) {

    const i = {

        created: {
        },
    removed: {
    },
changed: {
}
};
r.restorePAssembliesFromData(e, t, i, !1),
r.restoreContentsFromData(e, t, i, !1),
r.restoreNgWallsFromData(e, t, i, !1),
r.restoreLightsToData(e, t, i, !1),
!1  ! ==   o  &&  r._updateEntities(i, t)
},
saveRoomsToData(e, t) {

    e.forEachRoom((function (o) {

        t[o.ID]  ||  (t[o.ID] = {

            entity: o,
            parent: e,
            root: o.root
        })
}))
},
saveNgWallsToData(e, t) {

    e.forEachWall((function (e) {

        t[e.ID]  ||  r.saveNgWallToData(e, t)
    }))
},
saveNgWallToData(e, t) {

    if (!e) return;
    const o = [],
    i = [];
    for (const t in e.openings) o.push(t);
    for (const t in e.contents) i.push(t);
    t[e.ID] = {

        entity: e,
        from: e.from,
        to: e.to,
        height3d: e.height3d,
        cx: e.cx,
        cy: e.cy
    },
t[e.ID].openings = o,
t[e.ID].contents = i,
t[e.from.ID]  ||  r.savePointToData(e.from, t),
t[e.to.ID]  ||  r.savePointToData(e.to, t),
r.saveAssociationsToData(e, t)
},
savePointToData(e, t) {

    const o = [];
    if (e.parents)
    for (const t in e.parents) o.push(e.parents[t]);
    t[e.ID] = {

        entity: e,
        flag: e._flag,
        parents: o,
        x: e.x,
        y: e.y,
        z: e.z
    }
},
savePAssembliesToData(e, t) {

    e.forEachPAssembly((e => {

        r.saveContentToData(e, t);
        const o = HSCore.Util.Content.getPAssemblySpec(e);
        Object.assign(t[e.ID], o)
    }))
},
saveContentToData(e, t) {

    r.savePointToData(e, t),
    t[e.ID].rotation = e.rotation,
    t[e.ID].host = e.getHost() ? e.getHost().ID : null
},
saveContentsToData(e, t) {

    e.forEachContent((function (e) {

        t[e.ID]  ||  (e.instanceOf(HSConstants.ModelClass.NgCornerWindow) ? r.saveCornerWindowToData(e, t) : r.saveContentToData(e, t))
    })),
e.forEachGroup((function (e) {

    t[e.ID]  ||  r.saveGroupToData(e, t)
}))
},
saveLightsToData(e, t) {

    Object.values(e.lightgroups).forEach((e => {

        e.forEachMember((e => {

            r.saveLightToData(e, t)
        }))
}))
},
saveLightToData(e, t) {

    r.savePointToData(e, t)
},
saveCornerWindowToData(e, t) {

    r.saveContentToData(e, t),
    t[e.ID].parameters = _.cloneDeep(e.parameters),
    t[e.ID].partsInfo = _.cloneDeep(e.partsInfo);
    const o = [];
    Object.keys(e.children).forEach((function (i) {

        const n = e.children[i];
        o.push(n.ID), t[n.ID]  ||  (r.saveContentToData(n, t), t[n.ID].parameters = _.cloneDeep(n.parameters))
    })),
t[e.ID].children = o
},
saveGroupToData(e, t) {

    if (!e) return;
    r.saveContentToData(e, t);
    const o = [];
    Object.keys(e.members).forEach((function (i) {

        const n = e.members[i];
        t[n.ID]  ||  r.saveContentToData(n, t), o.push(n.ID)
    })),
t[e.ID].members = o
},
restorePAssembliesFromData(e, t, o, i) {

    Object.keys(t).forEach((e => {

        const n = t[e];
        n  &&  n.pAssembly instanceof HSCore.Model.PAssembly  &&  (r.restoreContentFromData(n.pAssembly, t, o, i), HSCore.Util.Content.addPAssembly(n))
    }))
},
restoreContentFromData(e, t, o, i) {

    if (!e  ||  !t[e.ID]) return;
    r.restorePointFromData(e, t, o, i),
    e.rotation = t[e.ID].rotation;
    const n = t[e.ID].host;
    if (n) {

        const o = t[n] ? t[n].entity : void 0;
        assert(o, "Error: there should be a host:" + n + " of content in data", "HSCore.Util"),
        o  &&  e.assignTo(o)
    }
},
restoreContentsFromData(e, t, o, i) {

    const n = o  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
};
e.forEachContent((function (o) {

    t[o.ID]  ||  (o.assignTo(null), e.removeChild(o.ID), n.removed[o.ID] = {

        parents: [e],
        child: o
    })
})),
e.forEachGroup((function (o) {

    t[o.ID]  ||  (o.assignTo(null), e.removeChild(o.ID), n.removed[o.ID] = {

        parents: [e],
        child: o
    })
}));
const a = Object.keys(t);
for (let e = 0, i = a.length; e < i; e++) {

    const i = a[e],
    n = t[i].entity;
    n  &&  (n.instanceOf(HSConstants.ModelClass.NgGroup) ? r.restoreGroupFromData(n, t, o, !1) : n.instanceOf(HSConstants.ModelClass.NgCornerWindow) ? r.restoreCornerWindowFromData(n, t, o, !1) : !n.instanceOf(HSConstants.ModelClass.NgContent)  &&  !n.instanceOf(HSConstants.ModelClass.NgSoftCloth)  ||  n.group  ||  r.restoreContentFromData(n, t, o, !1))
} !1  ! ==   i  &&  r._updateEntities(n, t)
},
restoreNgWallsFromData(e, t, o, i) {

    const n = o  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
};
e.forEachWall((e => {

    t[e.id]  ||  function (e) {

        const t = e.getUniqueParent();
        t  &&  e  &&  (t.removeChild(e.ID, !1), n.removed[e.ID] = {

            parents: [t],
            child: e
        }, n.changed[t.ID] = t)
}(e)
}));
const a = Object.keys(t);
for (let i = 0; i < a.length; i++) {

    const n = a[i],
    s = t[n].entity;
    s  &&  s instanceof HSCore.Model.Wall  &&  r._restoreNgWallFromData(e, s, t, o, !1)
} !1  ! ==   i  &&  r._updateEntities(n, t)
},
restoreLightsToData(e, t, o, i) {

    const n = o  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
};
Object.values(e.lightgroups).forEach((o => {

    o.forEachMember((o => {

        t[o.ID]  ||  (e.removeChild(o.ID), n.removed[o.ID] = {

            child: content
        })
}))
}));
const a = Object.keys(t);
for (let e = 0, i = a.length; e < i; e++) {

    const i = a[e],
    n = t[i].entity;
    n  &&  n.instanceOf(HSConstants.ModelClass.NgLight)  &&  r.restoreLightFromData(n, t, o, !1)
} !1  ! ==   i  &&  r._updateEntities(n, t)
},
_updateEntities(e, t) {

    if (!e) return;
    const o = function (e, t) {

        return e.child.ID - t.child.ID
    },
i = [];
for (const t in e.created) {

    const o = e.created[t];
    i.push(o)
}
i.sort(o),
i.forEach((function (e) {

    const t = e.parents,
    o = e.child;
    t.forEach((function (e) {

        e.signalChildAdded.dispatch({

            entity: o
        }), e.onEntityDirty()
}))
}));
const n = [];
for (const t in e.removed) {

    const o = e.removed[t];
    n.push(o)
}
n.sort(o),
n.reverse(),
n.forEach((function (e) {

    const t = e.parents,
    o = e.child;
    t.forEach((function (e) {

        e.signalChildRemoved.dispatch({

            entity: o
        })
}))
}));
const r = [];
for (const t in e.changed) {

    const o = e.changed[t];
    r.push(o)
}
r.sort((function (e, t) {

    return t.ID - e.ID
})),
r.forEach((function (e) {

    if (e.onEntityDirty(), e  &&  e.instanceOf  &&  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)) {

        const o = t[e.ID].host;
        if (o) {

            const i = t[o] ? t[o].entity : void 0;
            i  &&  e.assignTo(i)
        }
}
}))
},
_restoreNgWallFromData(e, t, o, i, n) {

    if (!t  ||  !o[t.ID]) return;
    const a = i  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
},
s = o[t.ID];
t.from  ! ==   s.from  &&  (t.from = s.from),
t.to  ! ==   s.to  &&  (t.to = s.to),
void 0  ! ==   s.cx  &&  t.cx  ! ==   s.cx  &&  (t.cx = s.cx),
void 0  ! ==   s.cy  &&  t.cy  ! ==   s.cy  &&  (t.cy = s.cy),
t.height3d  ! ==   s.height3d  &&  (t.height3d = s.height3d);
const l = s.openings,
c = s.contents,
d = [];
t.openings  &&  Object.keys(t.openings).forEach((function (e) {

    l.includes(e)  ||  d.push(e)
})),
d.forEach((function (e) {

    t.removeOpening(e)
}));
const h = [];
t.contents  &&  Object.keys(t.contents).forEach((function (e) {

    c.includes(e)  ||  h.push(e)
})),
h.forEach((function (e) {

    t.removeContent(e)
})),
l.forEach((function (e) {

    !t.openings[e]  &&  o[e]  &&  o[e].entity  &&  t.addOpening(o[e].entity)
})),
c.forEach((function (e) {

    !t.contents[e]  &&  o[e]  &&  o[e].entity  &&  t.addContent(o[e].entity)
})),
a.changed[t.ID] = t,
e.scene.activeLayer.children[t.ID]  ||  (e.scene.activeLayer.addChild(t), a.created[t.ID] = {

    parents: [e.scene.activeLayer],
    child: t
}),
o[t.from.ID]  &&  r.restorePointFromData(t.from, o, i, !1),
o[t.to.ID]  &&  r.restorePointFromData(t.to, o, i, !1),
r.restoreAssociationsToData(t, o),
!1  ! ==   n  &&  r._updateEntities(a, o)
},
saveAssociationsToData(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager.getAssociation(e.id);
    if (o) {

        const i = {
        };
    o.forEach((function (e) {

        const t = e.Class;
        i[t] ? i[t].push(e.firstTarget) : i[t] = [e.firstTarget]
    })),
t[e.id].association = i
}
},
restoreAssociationsToData(e, t) {

    HSCore.Doc.getDocManager().associationManager.replaceAssociation(e, t[e.id].association)
},
restorePointFromData(e, t, o, i) {

    const n = t[e.ID],
    a = o  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
};
e._flag = n.flag;
const s = function (e, t) {

    e  ||  (e = 0),
    t  ||  (t = 0),
    returnHSCore.UtilMath.nearlyEquals(e, t)
};
s(e.x, n.x)  &&  s(e.y, n.y)  &&  s(e.z, n.z)  ||  (a.changed[e.ID] = e, e.x = n.x, e.y = n.y, e.z = n.z);
const l = n.parents;
l  &&  l.forEach((function (t) {

    t  &&  !t.children[e.ID]  &&  (t.addChild(e, !1), a.created[e.ID] = {

        child: e,
        parents: l
    }, a.changed[t.ID] = t)
})),
!1  ! ==   i  &&  r._updateEntities(a, t)
},
restoreGroupFromData(e, t, o, i) {

    if (!e  ||  !t[e.ID]) return;
    const n = o  ||  {

        created: {
        },
    removed: {
    },
changed: {
}
};
r.restoreContentFromData(e, t, o, i);
const a = t[e.ID].members;
let s = !1;
a.forEach((function (i) {

    const n = t[i].entity;
    n  &&  (e.members.includes(n)  ||  (e.add(n), s = !0), n.instanceOf(HSConstants.ModelClass.NgGroup) ? r.restoreGroupFromData(n, t, o, !1) : r.restoreContentFromData(n, t, o, !1))
})),
s  &&  (n.changed[e.ID] = e)
},
restoreCornerWindowFromData(e, t, o, i) {

    e  &&  t[e.ID]  &&  (r.restorePointFromData(e, t, o, i), e.rotation = t[e.ID].rotation, e.__parameters = t[e.ID].parameters, e.partsInfo = t[e.ID].partsInfo, t[e.ID].children.forEach((function (i) {

        const n = t[i].entity;
        n  &&  (e.children[i]  ||  e.addChild(n), r.restoreContentFromData(n, t, o, !1), n.__parameters = t[i].parameters, (o  ||  {

            created: {
            },
        removed: {
        },
    changed: {
    }
}).changed[i] = n)
})), (o  ||  {

created: {
},
removed: {
},
changed: {
}
}).changed[e.ID] = e)
},
restoreLightFromData(e, t, o, i) {

    e  &&  t[e.ID]  &&  r.restorePointFromData(e, t, o, i)
}
}
}
