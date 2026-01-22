/**
 * Module: module_489344
 * Original ID: 489344
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.bedroomSorter = t.bathroomSorter = t.livingDiningRoomSorter = void 0;
class n {

    constructor() {

        this.scoreSteps = [],
        this.orderBySteps = []
    }
addFilter(e) {

    return this.filterFn = e,
    this
}
addInitializer(e) {

    return this.initializeFn = e,
    this
}
addScoreStep(e) {

    return this.scoreSteps.push(e),
    this
}
addOrderBy(e) {

    return this.orderBySteps.push(e),
    this
}
sort(e) {

    let t = [...e];
    this.filterFn  &&  (t = t.filter(this.filterFn)),
    this.initializeFn  &&  (t = t.map(this.initializeFn));
    for (const e of this.scoreSteps) t = t.sort(((t, n) => {

        const o = e.getter(t),
        r = e.getter(n);
        return e.higherTheBetter ? o - r : r - o
    })).map(((t, n) => ({

    ...t,
    score: (t.score  ||  0) + e.weight * (n + 1)
})));
return t.sort(((e, t) => {

    for (const n of this.orderBySteps) {

        const o = n.getter(e),
        r = n.getter(t);
        if (o  ! ==   r) return n.highestFirst ? r < o ? -1 : 1 : o < r ? -1 : 1
    }
return 0
})),
t
}
}

function o(e) {

    const t = e.roomInfoCentroid.glazedFacadeIndex,
    n = e.glazed_facade_index;
    if (t   == =  n) return 0;
    const o = Math.abs(t - n);
    return 1   == =  o  ||  3   == =  o ? 1 : 2   == =  o ? 2 : 10
}
t.livingDiningRoomSorter = (new n).addFilter((e => !!e.layout_json_string)).addInitializer((e => ({

    ...e,
    score: 0
}))).addScoreStep({

getter: e => e.matched_group_count,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: e => e.group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.main_group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.floor_distance + .5 * (e.doors_distance + e.windows_distance),
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.rounded_opening_host_similarity,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: o,
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.targetReduceStep + e.reduce_step,
higherTheBetter: !1,
weight: .4
}).addOrderBy({

getter: e => e.score,
highestFirst: !0
}),
t.bathroomSorter = (new n).addFilter((e => !!e.layout_json_string)).addInitializer((e => ({

    ...e,
    score: 0
}))).addScoreStep({

getter: e => e.matched_group_count,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: e => e.group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.main_group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.floor_distance + .5 * (e.doors_distance + e.windows_distance),
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.rounded_opening_host_similarity,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: o,
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.targetReduceStep,
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.targetReduceStep + e.reduce_step,
higherTheBetter: !1,
weight: .4
}).addOrderBy({

getter: e => e.matched_doors_count,
highestFirst: !0
}).addOrderBy({

getter: e => e.targetReduceStep,
highestFirst: !1
}).addOrderBy({

getter: e => e.score,
highestFirst: !0
}),
t.bedroomSorter = (new n).addFilter((e => !!e.layout_json_string)).addInitializer((e => ({

    ...e,
    score: 0
}))).addScoreStep({

getter: e => e.matched_group_count,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: e => e.group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.main_group_distance,
higherTheBetter: !1,
weight: .2
}).addScoreStep({

getter: e => e.doors_distance + e.windows_distance,
higherTheBetter: !1,
weight: .4
}).addScoreStep({

getter: e => e.floor_distance,
higherTheBetter: !1,
weight: .5
}).addScoreStep({

getter: e => e.rounded_opening_host_similarity,
higherTheBetter: !0,
weight: .4
}).addScoreStep({

getter: e => e.targetReduceStep + e.reduce_step,
higherTheBetter: !1,
weight: .4
}).addOrderBy({

getter: e => e.targetReduceStep,
highestFirst: !1
}).addOrderBy({

getter: e => e.score,
highestFirst: !0
})
}
