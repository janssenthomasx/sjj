/**
 * Module: Handler
 * Original ID: 997961
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = n(796049),
s = a(n(304883)),
c = "compass_degree";
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.signalHook = void 0, this.autoShowHide = void 0, this.app = void 0, this.compassWidgetRef = s.default.createRef(), this.setDegree = this.setDegree.bind(this), this.signalHook = new r.HSCore.Util.SignalHook(this), this.autoShowHide = !0
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.app, e.noUI  ||  this.renderCompassWidget(), this.signalHook.listen(this.app.signalViewActivated, this.onViewActivated).listen(this.app.signalDocumentOpened, this._onDocumentOpened).listen(this.app.signalDocumentClosed, this.onDocumentClosed).listen(this.app.signalMetadataChanged, this.onMetadataChanged)
        }
}, {

key: "onMetadataChanged",
value: function(e) {

    var t;
    e.data.attributes  &&  e.data.attributes.hasOwnProperty(c)  &&  (null   == =  (t = this.compassWidgetRef)  ||  void 0   == =  t  ||  null   == =  (t = t.current)  ||  void 0   == =  t  ||  t.updateDegree(e.data.attributes[c]))
}
}, {

key: "_onDocumentOpened",
value: function() {

    var e;
    null   == =  (e = this.compassWidgetRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.updateDegree(this.getDegree())
}
}, {

key: "onDocumentClosed",
value: function() {

    var e;
    null   == =  (e = this.compassWidgetRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.updateDegree(0)
}
}, {

key: "onViewActivated",
value: function(e) {

    this.autoShowHide  &&  ("svg"   == =  e.data.newView.name ? this.show() : this.hide())
}
}, {

key: "renderCompassWidget",
value: function() {

    var e = this;
    ReactDOM.render(s.default.createElement(l.CompassWidget, {

        degree: this.getDegree(),
        onDragStop: this.setDegree,
        ref: this.compassWidgetRef
    }), document.querySelector(".compasscontainer"), (function() {

    e.app.layoutMgr.register("compassWidget", document.querySelector(".compasswidget"))
}))
}
}, {

key: "isAutoShowHide",
value: function() {

    return this.autoShowHide
}
}, {

key: "setAutoShowHide",
value: function(e) {

    this.autoShowHide = e
}
}, {

key: "show",
value: function() {

    var e;
    null   == =  (e = this.compassWidgetRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.show()
}
}, {

key: "hide",
value: function() {

    var e;
    null   == =  (e = this.compassWidgetRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.hide()
}
}, {

key: "setDegree",
value: function(e) {

    this.app.designMetadata.set(c, e)
}
}, {

key: "getDegree",
value: function() {

    return this.app.designMetadata.get(c)  ||  0
}
}])
}()
}
