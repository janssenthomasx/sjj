/**
 * Module: module_440106
 * Original ID: 440106
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(929216)),
o = r(n(447006)),
i = r(n(446170)),
l = function() {

    function e() {

        (0, a.default)(this, e),
        (0, i.default)(this, "maps", void 0),
        (0, i.default)(this, "id", 0),
        (0, i.default)(this, "diffRecords", new Map),
        this.maps = Object.create(null)
    }
return (0, o.default)(e, [{

        key: "set",
        value: function(e, t) {

            this.diffRecords.set(e, this.maps[e]), this.maps[e] = t, this.id  +=  1
        }
}, {

key: "get",
value: function(e) {

    return this.maps[e]
}
}, {

key: "resetRecord",
value: function() {

    this.diffRecords.clear()
}
}, {

key: "getRecord",
value: function() {

    return this.diffRecords
}
}]),
e
}();
t.default = l
}
