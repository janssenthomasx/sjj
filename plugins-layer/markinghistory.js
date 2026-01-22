/**
 * Module: MarkingHistory
 * Original ID: 209324
 * Exports: MarkingHistory
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MarkingHistory = void 0;
var a = i(n(684190)),
r = i(n(999944));
t.MarkingHistory = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this.storage = null, this.markingRecords = [], this.storage = new HSApp.Util.Storage(HSFPConstants.PluginType.MarkingSystem)
    }), [{

        key: "addRecord",
        value: function(e) {

            if (e) {

                this.markingRecords  ||  (this.markingRecords = []);
                var t = this.markingRecords.indexOf(e);
                - 1  ! ==   t  &&  this.markingRecords.splice(t, 1), this.markingRecords.push(e), this.markingRecords.slice(-8)
            }
    }
}, {

key: "deleteRecord",
value: function(e) {

    var t = this.markingRecords.indexOf(e);
    - 1  ! ==   t  &&  this.markingRecords.splice(t, 1)
}
}, {

key: "getRecord",
value: function(e, t) {

    var n = this.markingRecords;
    return n ? (e  &&  (n = n.filter((function(t) {

        return t  ! ==   e  &&  t.startsWith(e)
    }))), Number.isInteger(t)  &&  (n = n.slice(-t)), n) : []
}
}, {

key: "clear",
value: function() {

    this.markingRecords = []
}
}])
}()
}
