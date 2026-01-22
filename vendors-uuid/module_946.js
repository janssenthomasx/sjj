/**
 * Module: module_946
 * Original ID: 946
 */

function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    });
var o = n(371),
r = n(379),
i = function() {

    function t(t, e) {

        this.sendErrorCount = 0,
        this.MaxSendErrorCount = 5,
        this.isPause = !1,
        this.sendData = e.sendData,
        this.name = t,
        this.sendingQueueSize = e.sendingQueueSize  ||  o.default.sendingQueueSize,
        this.maxSendTimeThreshold = 0  ! ==   e.maxSendTimeThreshold ? e.maxSendTimeThreshold  ||  o.default.maxSendTimeThreshold : e.maxSendTimeThreshold,
        this.sending = !1,
        this.sendNow = !1,
        this.isPause = !1,
        this.logCache = new r.LogCache(this.name, e.storageType)
    }
return t.prototype.pause = function() {

    this.isPause = !0
},
t.prototype.start = function() {

    this.isPause = !1
},
t.prototype.push = function(t, e) {

    void 0   == =  e  &&  (e = !1),
    this.logCache.addItems([t]),
    this.startSend(this.sendNow  ||  e)
},
t.prototype.startSend = function(t) {

    var e = this;
    if (void 0   == =  t  &&  (t = !1), !this.sending) return t  ||  this.logCache.queue.length  >=  this.sendingQueueSize ? (this.clearTimer(), void this.send()) : void(this.sendTimer  ||  (this.sendTimer = n.g.setTimeout((function() {

        e.send()
    }), this.maxSendTimeThreshold)));
this.sendNow = t
},
t.prototype.clearTimer = function() {

    this.sendTimer  &&  n.g.clearTimeout(this.sendTimer),
    this.sendTimer = void 0
},
t.prototype.send = function() {

    var t = this;
    if (!this.sending  &&  !this.isPause) {

        this.sending = !0,
        this.sendNow = !1,
        this.clearTimer();
        var e = Math.max(5, this.sendingQueueSize);
        this.logCache.moveItemsToSend(e).then((function(e) {

            return t.sendTask(e)
        })).then((function() {

        return t.sendErrorCount = 0, t.logCache.clearSendingQueue().catch((function() {
        }))
})).catch((function(e) {

if (console.error("send-log-data-error", e), t.sendErrorCount++, t.sendErrorCount  >=  t.MaxSendErrorCount) return t.logCache.clearSendingQueue().catch((function() {
}))
})).finally((function() {

t.sending = !1;
var e = t.sendNow;
if (t.sendNow = !1, e  ||  0   == =  t.sendErrorCount) return t.startSend(e);
t.sendErrorCount < t.MaxSendErrorCount  &&  setTimeout((function() {

    t.startSend(e)
}), 3e3)
}))
}
},
t.prototype.sendTask = function(t) {

    return t.length ? this.sendData(t) : Promise.resolve()
},
t
}();
e.default = i
}
