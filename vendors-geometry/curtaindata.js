/**
 * Module: CurtainData
 * Original ID: 668740
 * Exports: CurtainData
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CurtainData = void 0;
class n {

    static getDefaultSeekIdByXSize(e) {

        return this._defaultCurtains.map((t => ({

            item: t,
            diff: Math.abs(t.size.x - e)
        }))).sort(((e, t) => e.diff - t.diff))[0].item.id
}
static getDefaultCurtains() {

    return this._defaultCurtains
}
}
t.CurtainData = n,
n._defaultCurtains = [{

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
