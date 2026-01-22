/**
 * Module: module_579490
 * Original ID: 579490
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.updateGroup = t.originGroupType = t.getGroupItem = t.getAllGroupItems = t.deleteGroup = t.changeCurrentProdGroup = t.addGroup = void 0;
var o = i(n(753130)),
a = t.originGroupType = {

    REQUEST_GROUP: "REQUEST_GROUP",
    RECEIVE_GROUP: "RECEIVE_GROUP",
    REQUEST_ITEM: "REQUEST_ITEM",
    RECEIVE_ITEM: "RECEIVE_ITEM",
    ADDING_GROUP: "ADDING_GROUP",
    ADDED_GROUP: "ADDED_GROUP",
    DELETING_GROUP: "DELETING_GROUP",
    DELETED_GROUP: "DELETED_GROUP",
    UPDATING_GROUP: "UPDATING_GROUP",
    UPDATED_GROUP: "UPDATED_GROUP"
},
r = function() {

    return function(e) {

        return e({

            type: a.REQUEST_GROUP
        }),
    o.default.requestAllGroupItems().then((function(t) {

        var n;
        e((n = t, t[0], {

            type: a.RECEIVE_GROUP,
            groupItems: n
        }))
}))
}
},
s = function(e) {

    return function(t) {

        return t({

            type: a.REQUEST_ITEM
        }),
    o.default.requestAllGroupItems(e).then((function(e) {

        t({

            type: a.RECEIVE_ITEM,
            selectedItem: e
        })
}))
}
};
t.changeCurrentProdGroup = function(e) {

    e.name,
    e.fid;
    return function(e, t) {

        return e()
    }
},
t.addGroup = function(e, t) {

    return function(n) {

        return n({

            type: a.ADDING_GROUP
        }),
    o.default.addGroupItem(e).then((function(e) {

        return n(function(e) {

            return {

                type: a.ADDED_GROUP,
                name: e.name,
                fid: e.fid
            }
    }(e)), t  &&  o.default.signalAddGroup.dispatch({

    fid: e.fid,
    seekId: t
}), e
}))
}
},
t.deleteGroup = function(e, t) {

    return function(n) {

        return n({

            type: a.DELETING_GROUP
        }),
    o.default.deleteGroup(e, t).then((function(e) {

        n(function(e) {

            return {

                type: a.DELETED_GROUP,
                fid: e.fid
            }
    }(e))
}))
}
},
t.updateGroup = function(e, t) {

    return function(n) {

        return n({

            type: a.UPDATING_GROUP
        }),
    o.default.updateGroup(e, t).then((function(e) {

        n(function(e) {

            return {

                type: a.UPDATED_GROUP,
                fid: e.fid,
                name: e.name
            }
    }(e))
}))
}
},
t.getAllGroupItems = function() {

    return function(e, t) {

        return e(r())
    }
},
t.getGroupItem = function(e) {

    return function(t, n) {

        return t(s(e))
    }
}
}
