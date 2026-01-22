/**
 * Module: DoubleJudge
 * Original ID: 737216
 * Exports: DoubleJudge, SingleJudge, Judge
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defaultJudge = t.configs = t.DoubleJudge = t.SingleJudge = t.Judge = void 0,
t.getJudgeClass = function(e) {

    if (2   == =  e.length) return l;
    return c
};
const o = n(815362),
r = n(584952),
a = n(929129),
i = {

    onTheFloor: void 0,
    onTheWall: void 0
};
class s {

    constructor(e) {

        this._config = {

            ...i,
            ...e
        }
}
getScore(e, t = !0) {

    return t ? e.score : -e.score
}
getValid(e, t) {

    return !t ? .checkValid  ||  e  >=  0
}
}
t.Judge = s;
class c extends s {

    execute(e, t) {

        const n = [];
        if (this._config.onTheFloor) {

            const t = this.getScore(this._config.onTheFloor, 0   == =  e.content ? .z),
            o = this.getValid(t, this._config.onTheFloor);
            n.push({

                type: r.EnGroupReasonType.OnTheFloor,
                score: t,
                ids: [e.id],
                valid: o
            })
    }
if (this._config.onTheWall) {

    let a = !1;
    const i = e.content.outline[2],
    s = e.content.outline[3];
    if (i  &&  s) {

        const e = new o.Line2d(new o.Vector2(i.x, i.y), new o.Vector2(s.x, s.y));
        a = t.some((t => o.MathAlg.CalculateOverlap.curve2ds(t, e, new o.Tolerance(.001))[0]))
    }
const c = this.getScore(this._config.onTheWall, a),
l = this.getValid(c, this._config.onTheWall);
n.push({

    type: r.EnGroupReasonType.OnTheWall,
    score: c,
    ids: [e.id],
    valid: l
})
}
return n
}
}
t.SingleJudge = c;
class l extends s {

    execute(e, t) {

        const n = [];
        {

            const o = this._config.adaptation ? this.getScore(this._config.adaptation) : 0,
            a = this.getValid(o, this._config.adaptation);
            n.push({

                type: r.EnGroupReasonType.Adaptation,
                score: o,
                ids: [e.id, t.id],
                valid: a
            })
    }
return n
}
}
t.DoubleJudge = l,
t.configs = [{

        types: [a.TypeConfigs.bed],
        config: {

            onTheFloor: {

                score: 1,
                checkValid: !0
            },
        onTheWall: {

            score: 1
        }
}
},
{

    types: [(0, a.getEntityTypesByConfigs)(a.SofaConfigs)],
    config: {

        onTheFloor: {

            score: 1,
            checkValid: !0
        },
    onTheWall: {

        score: 1
    }
}
},
{

    types: [
        [...a.TypeConfigs.table,
            ...a.TypeConfigs.secondaryTable]
    ],
config: {

    onTheFloor: {

        score: 1,
        checkValid: !0
    }
}
},
{

    types: [a.TypeConfigs.rug],
    config: {

        onTheFloor: {

            score: 1,
            checkValid: !0
        }
}
},
{

    types: [(0, a.getEntityTypesByConfigs)(a.CurtainConfigs)],
    config: {

        onTheWall: {

            score: 1,
            checkValid: !0
        }
}
},
{

    types: [(0, a.getEntityTypesByConfigs)(a.SofaConfigs),
        a.TypeConfigs.rug],
    config: {

        adaptation: {

            score: 1
        }
}
},
{

    types: [
        [...a.TypeConfigs.table,
            ...a.TypeConfigs.secondaryTable],
        a.TypeConfigs.chair
    ],
config: {

    adaptation: {

        score: 1
    }
}
}],
t.defaultJudge = new c
}
