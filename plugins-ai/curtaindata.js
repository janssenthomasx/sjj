/**
 * Module: CurtainData
 * Original ID: 439250
 * Exports: CurtainData
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CurtainData = void 0;
var o = a(n(684190)),
i = a(n(999944));
(t.CurtainData = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "getDefaultSeekIdByXSize",
        value: function(e) {

            return this._defaultCurtains.map((function(t) {

                return {

                    item: t,
                    diff: Math.abs(t.size.x - e)
                }
        })).sort((function(e, t) {

        return e.diff - t.diff
    }))[0].item.id
}
}, {

key: "getDefaultCurtains",
value: function() {

    return this._defaultCurtains
}
}])
}())._defaultCurtains = [{

    id: "4039e963-46d1-40d1-9b98-0e40944bc3c9",
    size: {

        x: 1732,
        y: 197,
        z: 2688
    }
},
{

    id: "a8f0a592-3f5c-4ac0-945b-93c0e7e845eb",
    size: {

        x: 2276,
        y: 197,
        z: 2688
    }
},
{

    id: "0ab49c6b-b68a-47d8-a0c5-1e889a3ef036",
    size: {

        x: 2648,
        y: 197,
        z: 2688
    }
},
{

    id: "815db39f-51e2-465f-ba7d-ceac79e6cf8f",
    size: {

        x: 3590,
        y: 200,
        z: 2688
    }
},
{

    id: "afc157c4-2001-4770-923a-f5af9be6e515",
    size: {

        x: 4550,
        y: 200,
        z: 2688
    }
}]
}
