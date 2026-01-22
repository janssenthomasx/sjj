/**
 * Module: Handler
 * Original ID: 856699
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(37889),
s = n(209324);
t.Handler = function() {

    return (0, r.default)((function e() {

        var t = this;
        (0, a.default)(this, e), this._markingHistory = void 0, this._caseEntryWidget = void 0, this.dependencies = void 0, this._context = void 0, this._app = void 0, this.signalMarkingToLog = void 0, this.handleDialogClose = function() {

            t.signalMarkingToLog.dispatch({

                type: "close"
            })
    }, this.handleDialogSubmit = function(e) {

    t.signalMarkingToLog.dispatch({

        type: "submit"
    })
}, this._caseEntryWidget = void 0, this._markingHistory = new s.MarkingHistory, this.signalMarkingToLog = new HSCore.Util.Signal
}), [{

    key: "init",
    value: function(e) {

        this._context = e.context, this._app = e.app, this.dependencies = e.dependencies, this.renderCaseEntry()
    }
}, {

key: "renderCaseEntry",
value: function() {

    this.signalMarkingToLog.dispatch({

        type: "open"
    }), this._caseEntryWidget = ReactDOM.render(React.createElement(o.MarkingSystemEntry, {

    onClose: this.handleDialogClose,
    onSubmit: this.handleDialogSubmit
}), document.querySelector(".markingSystemEntry"))
}
}, {

key: "addMarkingHistory",
value: function(e) {

    this._markingHistory.addRecord(e)
}
}, {

key: "getMarkingHistory",
value: function() {

    return this._markingHistory.getRecord()
}
}])
}()
}
