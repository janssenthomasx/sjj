/**
 * Module: MessageMgr
 * Original ID: 15263
 * Exports: MessageMgr
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MessageMgr = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = n(901869),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(854520)),
c = n(231063);
var u = Object.keys(l),
d = function() {

    return (0, r.default)((function e() {

        var t = this;
        (0, a.default)(this, e), this.opNameTable = new Map, this.opTaskQueue = [], this._scb = void 0, this._fcb = void 0, this._pcb = void 0, this._selCb = void 0, this._hisMsgMgr = c.HistoryMsgManager.getInstance(), u.forEach((function(e) {

            t.opNameTable.has(l[e].getId())  &&  console.error("Duplicated HomeGPT operation: " + l[e].getId()), t.opNameTable.set(l[e].getId(), e)
        }))
}), [{

    key: "_createOperation",
    value: function(e) {

        var t = this.opNameTable.get(e);
        if (l[t]) return new l[t]
    }
}, {

key: "_createMockOperationMessage",
value: function(e) {

    var t = this.opNameTable.get(e);
    if (l[t]) return l[t].createMockMessage()
}
}, {

key: "_OnOperationBegin",
value: function(e) {

    this._scb  &&  this._scb(e)
}
}, {

key: "_OnOperationProcess",
value: function(e) {

    this._pcb  &&  this._pcb(e)
}
}, {

key: "_OnOperationEnd",
value: function(e, t, n) {

    this._fcb  &&  (n  &&  n.required  &&  "fail"  ==  e ? (this._fcb(!0, e, t, n), this._clearRunningOp()) : this._fcb(0  ==  this.opTaskQueue.length, e, t, n)), this._runningOpTask()
}
}, {

key: "_clearRunningOp",
value: function() {

    this.opTaskQueue.length = 0, this._scb = void 0, this._fcb = void 0, this._pcb = void 0, this._selCb = void 0
}
}, {

key: "_runningOpTask",
value: function() {

    if (this.opTaskQueue.length > 0) {

        var e = this.opTaskQueue.shift();
        e.op.execute(e.msg, this._OnOperationBegin.bind(this), this._OnOperationEnd.bind(this), this._selCb.bind(this), this._OnOperationProcess.bind(this))
    } else this._clearRunningOp()
}
}, {

key: "execute",
value: function(e, t, n, i, o) {

    if (this.opTaskQueue.length > 0) return !1;
    this._scb = t, this._fcb = n, this._pcb = o, this._selCb = i;
    var a = (0, s.parseParams)(e);
    if (!a) return this._OnOperationEnd("fail", e), !1;
    if (Array.isArray(a))
    for (var r = 0; r < a.length; ++r) {

        var l = a[r],
        c = this._createOperation(l.operationType);
        if (!c) {

            this.opTaskQueue.length = 0, this._OnOperationEnd("fail", l.reply, l);
            break
        }
    this.opTaskQueue.push({

        op: c,
        msg: l
    })
} else {

var u;
this._hisMsgMgr.setHistoryMsg("historyQuery", null  ==  a  ||  null   == =  (u = a.params)  ||  void 0   == =  u ? void 0 : u.modifyQuery), this._hisMsgMgr.setHistoryMsg("historyQueryOpType", a.operationType);
var d = this._createOperation(a.operationType);
if (!d) return this._OnOperationEnd("fail", a.reply, a), !1;
this.opTaskQueue.push({

    op: d,
    msg: a
})
}
return this.opTaskQueue.sort((function(e, t) {

    return e.msg.priority - t.msg.priority
})), this._runningOpTask(), !0
}
}, {

key: "testOperation",
value: function(e, t, n, i, o) {

    if (this.opTaskQueue.length > 0) return !1;
    this._scb = t, this._fcb = n, this._pcb = o, this._selCb = i;
    var a = this._createMockOperationMessage(e);
    if (!a) return this._OnOperationEnd("fail", "test failed"), !1;
    if (Array.isArray(a))
    for (var r = 0; r < a.length; ++r) {

        var s = a[r],
        l = this._createOperation(s.operationType);
        if (!l) {

            this.opTaskQueue.length = 0, this._OnOperationEnd("fail", s.reply, s);
            break
        }
    this.opTaskQueue.push({

        op: l,
        msg: s
    })
} else {

var c = this._createOperation(a.operationType);
if (!c) return this._OnOperationEnd("fail", a.reply, a), !1;
this.opTaskQueue.push({

    op: c,
    msg: a
})
}
return this.opTaskQueue.sort((function(e, t) {

    return e.msg.priority - t.msg.priority
})), this._runningOpTask(), !0
}
}])
}();
t.MessageMgr = new d
}
