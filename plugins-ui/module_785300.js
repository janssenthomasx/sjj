/**
 * Module: module_785300
 * Original ID: 785300
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(579490),
o = n(553050),
a = (n(948579), (0, o.combineReducers)({

    groupItems: function() {

        var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
        t = arguments.length > 1 ? arguments[1] : void 0;
        switch (t.type) {

            case i.originGroupType.RECEIVE_GROUP:
            return t.groupItems;
            case i.originGroupType.ADDED_GROUP:
            var n = {

                name: t.name,
                fid: t.fid
            },
        o = e.slice(0);
        return o.splice(1, 0, n), o;
        case i.originGroupType.DELETED_GROUP:
        return e.filter((function(e, n) {

            return e.fid  ! ==   t.fid
        }));
    case i.originGroupType.UPDATED_GROUP:
    return e.map((function(e, n) {

        return e.fid   == =  t.fid  &&  (e.name = t.name), e
    }));
case i.originGroupType.UPDATING_GROUP:
case i.originGroupType.REQUEST_GROUP:
case i.originGroupType.ADDING_GROUP:
case i.originGroupType.DELETING_GROUP:
default:
return e
}
}
}));
t.default = a
}
