/**
 * Module: module_508165
 * Original ID: 508165
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.validOperation = t.operationClassify = t.isSingleRoomModeEnd = t.isInCategoryArea = t.getCategoryInfo = t.getBatchRequestInfo = t.dumpSelectionInfo = void 0;
var a = i(n(420799)),
r = i(n(194243)),
o = n(932193),
s = n(635589);

function l(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.dumpSelectionInfo = function() {

    var e = function(e) {

        return e.toFixed(5)
    },
t = function(e) {

    return "ID: " + e.ID + " ClassName: " + e.Class
},
n = function(n) {

    return t(n) + " seekid: " + n.seekId + " contentType: " + n.contentType.getTypeString() + " bounding size: [" + e(n.XSize) + ", " + e(n.YSize) + ", " + e(n.ZSize) + "] x=" + e(n.x) + ";
    y=" + e(n.y) + ";
    z=" + e(n.z)
},
i = function(e) {

    return "[Content] " + n(e) + " rotation=" + e.rotation
},
a = function(e) {

    var t = e.getHost() instanceof s.HSCore.Model.Wall;
    return n(e) + " onHost: " + t + " swing=" + e.swing
},
o = function(t) {

    return "(" + e(t.x) + ", " + e(t.y) + ")"
},
l = "",
u = HSApp.App.getApp().selectionManager.selected(),
c = s.HSConstants.ModelClass,
d = new Map;
return d.set(c.NgContent, i),
d.set(c.NgCurtain, i),
d.set(c.NgSoftCloth, i),
d.set(c.NgWindow, (function(e) {

    return "[Window] " + a(e)
})),
d.set(c.NgDoor, (function(e) {

    return "[Door] " + a(e)
})),
d.set(c.NgHole, (function(e) {

    return "[Hole] " + a(e)
})),
d.set(c.NgGroup, (function(e) {

    return "[Group] " + n(e)
})),
d.set(c.NgFloor, (function(e) {

    return "[Floor] " + t(e) + " "
})),
d.set(c.NgCeiling, (function(e) {

    return "[Ceiling] " + t(e) + " "
})),
d.set(c.NgWall, (function(e) {

    return "[Wall] " + t(e) + " from: " + o(e.from) + " to: " + o(e.to)
})),
d.set(c.NgVertex, (function(e) {

    return "[Vertex] " + t(e) + " " + o(e)
})),
d.set(c.NgPAssembly, (function(e) {

    var i = "null";
    return e._host  &&  (i = e._host.Class ? e._host.Class : "unknown", i = t(e._host) + "(" + i + ")"), "[PAssembly] " + n(e) + " host: " + i
})),
u.forEach((function(e) {

    var n = "",
    a = "object"   == =  (0, r.default)(e)  &&  e.Class,
    o = d.get(a);
    n = o ? o(e) : e  &&  e.instanceOf  &&  e.instanceOf(s.HSConstants.ModelClass.NgContent) ? i(e) : t(e), l  +=  n + " "
})),
l.trim() ? l.trim() : u
},
t.getBatchRequestInfo = function(e) {

    var t = {
    },
n = "",
i = "";
if (e.type) {

    var r = e._subRequests;
    if (r  &&  Array.isArray(r)  &&  r.length > 0) {

        var o = [];
        r.forEach((function(e) {

            [s.HSConstants.RequestType.Composite, s.HSConstants.RequestType.Composite].includes(e.type) ? o.push.apply(o, (0, a.default)(e._subRequests)) : o.push(e)
        }));
    var l = function(e) {

        var t = e.map((function(e) {

            return e  &&  e.getCategory()
        })).filter((function(e) {

        return e
    })),
n = e.slice(0, 20).map((function(e) {

    return e  &&  e.getDescription()
})).filter((function(e) {

return e
}));
return {

    group: c(t)  ||  t[0],
    description: n.length < 2 ? n[0] : n.reduce((function(e, t) {

        return "request: ".concat(e, "--\x3e request: ").concat(t)
    }))
}
}(o);
t.subRequest = o.slice(0, 20).map((function(e) {

    return e  &&  e.type
})),
i = l.group,
n = l.description
} else i = e.getCategory(),
n = e.getDescription()
}
return {

    arg: t,
    description: n,
    group: i
}
};
var c = function(e) {

    var t,
    n = 1;
    e.reduce((function(e, i) {

        return e[i] ? e[i]  +=  1 : e[i] = 1, e[i] > n  &&  (n = e[i], t = i), e
    }), {
});
return t
};
t.isInCategoryArea = function(e) {

    var t,
    n = ["catalogLibContainer",
        "catalogIndependentContainer",
        "hsc-product-page-container"],
    i = !1,
    a = l(e.composedPath());
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value,
            o = r  &&  (r.className  ||  r.id);
            if (n.includes(o)) {

                i = !0;
                break
            }
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
},
t.getCategoryInfo = function(e) {

    var t = {
    };
t.id = e.subMenuData  &&  e.subMenuData.id  ||  e.id  ||  "",
t.text = e.subMenuData  &&  e.subMenuData.text  ||  e.text  ||  "",
t.name = e.subMenuData  &&  e.subMenuData.name  ||  e.name  ||  "",
t.type = e.logType ? e.logType : "clickCategoryPanel",
t.categoryId = e.categoryId,
t.searchStatus = e.searchStatus,
t.seekId = e.id,
t.payIndexFlag = e.payIndexFlag,
t.saleInfo = e.saleInfo,
void 0  ! ==   e.text  &&  (t.text = e.text),
void 0  ! ==   e.isFav  &&  (t.isFav = e.isFav),
void 0  ! ==   e.targetType  &&  (t.targetType = e.targetType),
void 0  ! ==   e.filterKeyId  &&  (t.filterKeyId = e.filterKeyId),
void 0  ! ==   e.filterKeyName  &&  (t.filterKeyName = e.filterKeyName),
void 0  ! ==   e.filterValueId  &&  (t.filterValueId = e.filterValueId),
void 0  ! ==   e.filterValueName  &&  (t.filterValueName = e.filterValueName),
void 0  ! ==   e.searchType  &&  (t.searchType = e.searchType),
void 0  ! ==   e.action  &&  (t.action = e.action),
void 0  ! ==   e.area  &&  (t.area = e.area),
void 0  ! ==   e.pageNum  &&  (t.pageNum = e.pageNum),
void 0  ! ==   e.pos  &&  (t.position = e.pos);
var n = {

    id: t.id,
    name: t.text
};
if (e.selectedPath  &&  e.selectedPath.path  &&  e.selectedPath.path.length > 0) {

    for (var i = e.selectedPath.path.map((function(e) {

        return {

            id: e.id,
            name: e.name
        }
})), a = i.length, r = a - 1; 0 < r  &&  r < a; r--) r > 0  &&  (i[r - 1].subItem = i[r]);
n.subItem = i[0],
t.level = "目录第".concat(a, "级")
}
return t.path = n,
t
},
t.validOperation = function(e) {

    var t = void 0;
    if (o.wallCmdNames.includes(e)) {

        var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
        n  &&  (t = n.checkRoomClosed(!0))
    }
return t
},
t.operationClassify = function(e) {

    var t = void 0;
    return o.contentCmdNames.includes(e) ? t = HSFPConstants.LogGroupTypes.ContentOperation : o.lightPositionCmdNames.includes(e) ? t = HSFPConstants.LogGroupTypes.LightPositionOperation : o.lightPropertyCmdNames.includes(e)  &&  (t = HSFPConstants.LogGroupTypes.LightPropertyOperation),
    t
},
t.isSingleRoomModeEnd = function(e) {

    var t = HSApp.App.getApp();
    e  ! ==   HSFPConstants.CommandType.EnterSingleRoomMode  ||  t.selectionManager.selected()[0]  ||  t.userTrackLogger.push("enter.SingleRoomMode", {

        description: "退出单房间模式",
        validOperation: !1,
        group: HSFPConstants.LogGroupTypes.ViewOperation
    }, {

    sendNow: !0,
    triggerType: "end"
})
}
}
