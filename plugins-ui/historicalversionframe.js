/**
 * Module: HistoricalVersionFrame
 * Original ID: 522015
 * Exports: HistoricalVersionFrame
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HistoricalVersionFrame = void 0;
var o = i(n(332541)),
a = (i(n(747480)), i(n(684190))),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = i(n(304883)),
d = n(720239);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.HistoricalVersionFrame = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).state = {

            list: [],
            newestVersionId: void 0,
            currentPage: 1,
            showFilter: !1,
            total: 0,
            onlyManual: !1,
            disableSubmit: !0,
            selectedVersionId: void 0
        },
    n.onPageChange = n.onPageChange.bind(n),
    n.onFilterChange = n.onFilterChange.bind(n),
    n.onSelectVersion = n.onSelectVersion.bind(n),
    n.onOpen = n.onOpen.bind(n),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.getListData(!0)
        }
}, {

key: "getListData",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    n = this.props.getListData,
    i = this.state,
    o = i.currentPage,
    a = i.onlyManual,
    r = {

        offset: (o - 1) * d.LIMIT,
        limit: d.LIMIT,
        versionTypeList: JSON.stringify([HSFPConstants.DesignVersionType.NormalVersionType])
    };
return a  &&  Object.assign(r, {

    saveType: 1
}), n(r).then((function(n) {

var i = n.list,
o = n.total,
a = {
};
Object.assign(a, n), t  &&  Object.assign(a, {

    currentPage: 1,
    showFilter: o > 0,
    newestVersionId: i[0]  &&  i[0].versionId
}), e.setState(a)
})).catch((function() {

e.setState({

    list: []
})
}))
}
}, {

key: "onPageChange",
value: function(e) {

    this.setState({

        currentPage: e
    }, this.getListData)
}
}, {

key: "onFilterChange",
value: function(e) {

    this.setState({

        onlyManual: e,
        currentPage: 1
    }, this.getListData)
}
}, {

key: "onSelectVersion",
value: function(e) {

    this.setState({

        selectedVersionId: e,
        disableSubmit: !1
    })
}
}, {

key: "onOpen",
value: function(e) {

    var t = this.props.onOpen;
    t(e)
}
}, {

key: "render",
value: function() {

    return u.default.createElement(d.VersionListModal, (0, o.default)({
    }, this.state, {

    onPageChange: this.onPageChange,
    onFilterChange: this.onFilterChange,
    onSelectVersion: this.onSelectVersion,
    onOpen: this.onOpen,
    onCancel: this.props.onCancel
}))
}
}])
}(u.default.Component)
}
