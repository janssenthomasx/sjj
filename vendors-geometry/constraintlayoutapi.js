/**
 * Module: ConstraintLayoutApi
 * Original ID: 540511
 * Exports: DifyApi, ConstraintLayoutApi
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DifyApi = t.ConstraintLayoutApi = void 0;
const r = o(n(177384)),
a = "http://localhost:3003/api",
i = a + "/layout-search",
s = a + "/dify",
c = "clip12a0";
let l = 1;
const d = async (e, t = "mtop") => {

    const n = `[${
            l++
        }] ${
    e.data.fc
} 检索 ${
t
} 接口耗时：`;
r.default.time(n);
let o = [];
switch (t) {

    case "injected":
    case "localhost":
    {

        const t = await fetch(i, {

            method: "POST",
            headers: {

                "Content-Type": "application/json"
            },
        body: JSON.stringify(e)
    });
o = (await t.json()).results
}
break;
case "mtop":
o = (await NWTK.mtop.ConstraintLayout.search(e)).data.result  ||  [],
o.forEach((e => {

    for (const n in e) e.hasOwnProperty(n)  &&  (e[n] = (t = e[n], !isNaN(parseFloat(t))  &&  isFinite(t) ? Number(t) : t));
    var t
}))
}
return r.default.timeEnd(n),
o
},
u = "true"   == =  new URLSearchParams(window ? .location ? .search).get("CLLocalApi") ? "localhost" : "mtop";
t.ConstraintLayoutApi = {

    designSearch: async e => {

        if ("fp"   == =  HSApp.Config.TENANT) {

            const t = {

                data: {

                    fc: "rf_search_global_template_design",
                    args: _(e),
                    k: e.k ? ? 5
                }
        };
    return await d(t, u)
} {

const t = {

    data: {

        fc: "rf_search_template_design",
        args: T(e),
        k: e.k ? ? 5
    }
};
return await d(t, u)
}
},
estimateRoomType: async e => {

    const t = {

        data: {

            fc: "rf_search_similar_floor",
            args: C(e),
            k: e.k ? ? 5
        }
};
return await d(t, u)
},
copilotLayoutSearch: async e => {

    const t = {

        data: {

            fc: "rf_search_desigcopilot_layout",
            args: p(e),
            k: e.k ? ? 5
        }
},
n = await d(t, u);
for (const e of n) e.image = {

    desc: e.room_id,
    src: h(e.room_id)
};
return n
},
layoutSearch: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_ranking_test_layout`,
        args: p(e),
        k: e.k ? ? 5
    }
},
n = await d(t, u);
for (const e of n) e.image = {

    desc: e.room_id,
    src: h(e.room_id)
};
return n
},
layoutSearchGroupFloorOpening: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_floor_opening`,
        args: y(e),
        k: e.k ? ? 5
    }
},
n = await d(t, u);
for (const e of n) e.image = {

    desc: e.room_id,
    src: h(e.room_id)
};
return n
},
layoutSearchGroupFloorOpeningCount: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_floor_opening_count`,
        args: y(e),
        k: e.k ? ? 5
    }
};
return await d(t, u)
},
layoutSearchFloorCoversContents: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_concavehull_opening`,
        args: y(e),
        k: e.k ? ? 5
    }
},
n = await d(t, u);
for (const e of n) e.image = {

    desc: e.room_id,
    src: h(e.room_id)
};
return n
},
layoutSearchWithVector: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_vector_opening`,
        args: m(e),
        k: e.k ? ? 5
    }
},
n = await d(t, u);
for (const e of n) e.image = {

    desc: e.room_id,
    src: h(e.room_id)
};
return n
},
groupSearchByRoomId: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_data_by_roomid`,
        args: b(e),
        k: e.k ? ? 1e3
    }
};
return await d(t, u)
},
groupSearch: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_group_data_by_designid`,
        args: v(e),
        k: e.k ? ? 1e3
    }
};
return await d(t, u)
},
searchRoomsOfDesignId: async e => {

    const t = {

        data: {

            fc: `${
                c
            }_search_rooms_of_design_id`,
        args: E(e),
        k: e.k ? ? 50
    }
};
return await d(t, u)
}
},
t.DifyApi = {

    getBestLayoutIndex: async (e, t) => {

        const n = {

            data: {

                fc: "dify_get_best_layout_index",
                args: {

                    targetRoomType: e,
                    urls: t
                }
        }
};
return await (async (e, t = "mtop") => {

    const n = `[${
            l++
        }] ${
    e.data.fc
} 调用 ${
t
} 接口耗时：`;
let o;
switch (r.default.time(n), t) {

    case "injected":
    case "localhost":
    {

        const t = await fetch(s, {

            method: "POST",
            headers: {

                "Content-Type": "application/json"
            },
        body: JSON.stringify(e)
    });
o = await t.json()
}
break;
case "mtop":
throw new Error("mtop request not been implemented yet.")
}
return r.default.timeEnd(n), o
})(n, u)
}
};
const h = e => `https://jr-alpha-cms-assets.oss-cn-beijing.aliyuncs.com/LayoutThumbnails/${
    e
}.png`,
f = (e, t) => {

    const {

        polygon: n,
        strictMode: o
    } = e;
return o ? `array[${
        t.map((e=>`ROW(${
            e.hostCurveIndex
        }, ${
        e.openingIndex
    }, ${
    e.posParam.startParam
}, ${
e.posParam.centerParam
}, ${
e.posParam.endParam
})`)).join(", ")
}]::${
c
}_opening_host_info[]` : `array[]::${
c
}_opening_host_info[]`
},
g = e => e ? `array[ ${
        e.map((e=>`ROW(${
            e.xLength.toFixed(7)
        }, ${
        e.yLength.toFixed(7)
    }, '${
    e.type
}', '{
${
    [...e.categoryIds, "cabb5091-b54f-4fe9-b990-a7ac1b1b2803", "cabb5091-b54f-4fe9-b990-a7ac1b1b2803"].join(", ")
}}')`)).join(", ")
}]::${
c
}_minimal_group_info2[]` : `array[]::${
c
}_minimal_group_info2[]`,
p = e => {

    const {

        polygon: t,
        numOfOuterCurves: n,
        roomTypes: o,
        strictMode: r,
        groupInfos: a,
        origin: i
    } = e,
s = o.includes("Bathroom") ? .1 : .25,
c = o.map((e => `'${
    e
}'`)).join(", ");
return ["POLYGON EMPTY",
    t.centroid.floorPolygonWKT,
    "POLYGON EMPTY",
    "POLYGON EMPTY",
    t.centroid.numOfOuterCurves ? ? n,
    s,
    `array[${
            c
        }]::text[]`,
i ? ? "domestic",
r,
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "door"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "window"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "feature"   == =  e))),
g(a)].map((e => e.toString()))
},
y = e => {

    const {

        polygon: t,
        numOfOuterCurves: n,
        roomTypes: o,
        strictMode: r,
        groupInfos: a,
        origin: i
    } = e,
s = o.includes("Bathroom") ? .1 : .25,
c = o.map((e => `'${
    e
}'`)).join(", ");
return ["POLYGON EMPTY",
    t.centroid.floorPolygonWKT,
    "POLYGON EMPTY",
    "POLYGON EMPTY",
    t.centroid.numOfOuterCurves ? ? n,
    s,
    `array[${
            c
        }]::text[]`,
i ? ? "domestic",
r,
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "door"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "window"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "feature"   == =  e))),
g(a),
t.centroid.openings.doorsBottomProfilesWKT,
t.centroid.openings.windowsBottomProfilesWKT,
t.centroid.glazedFacadeIndex].map((e => e.toString()))
},
m = e => {

    const {

        polygon: t,
        numOfOuterCurves: n,
        roomTypes: o,
        strictMode: r,
        groupInfos: a,
        origin: i,
        vector: s
    } = e,
c = o.includes("Bathroom") ? .1 : .25,
l = o.map((e => `'${
    e
}'`)).join(", ");
return ["POLYGON EMPTY",
    t.centroid.floorPolygonWKT,
    "POLYGON EMPTY",
    "POLYGON EMPTY",
    t.centroid.numOfOuterCurves ? ? n,
    c,
    `array[${
            l
        }]::text[]`,
i ? ? "domestic",
r,
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "door"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "window"   == =  e))),
f(e, t.centroid.openings.hostInfos.filter((({

    openingType: e
}) => "feature"   == =  e))),
g(a),
t.centroid.openings.doorsBottomProfilesWKT,
t.centroid.openings.windowsBottomProfilesWKT].map((e => e.toString()))
},
b = e => {

    const {

        roomId: t
    } = e;
return [t].map((e => e.toString()))
},
v = e => {

    const {

        designId: t
    } = e;
return [t].map((e => e.toString()))
},
T = e => {

    const {

        bathroomNum: t,
        bedroomNum: n,
        livingroomNum: o,
        area: r
    } = e;
return [r,
    n,
    t,
    o].map((e => e.toString()))
},
_ = e => {

    const {

        bathroomNum: t,
        bedroomNum: n,
        livingroomNum: o,
        area: r,
        excludedRegion: a
    } = e;
return [r,
    n,
    t,
    o,
    a ? ? "美国"].map((e => e.toString()))
},
C = e => {

    const {

        floorOuterWKT: t,
        source: n
    } = e;
return [t,
    .1,
    !1,
    n].map((e => e.toString()))
},
E = e => {

    const {

        designId: t
    } = e;
return [t].map((e => e.toString()))
}
}
