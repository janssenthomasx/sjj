/**
 * Module: Api
 * Original ID: 61127
 * Exports: IMessage, FieldValueWrapper, FieldValueType, EntityTransactionType, BatchRequest, Manager, Session, Request, Common, Api
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IMessage = t.FieldValueWrapper = t.FieldValueType = t.EntityTransactionType = t.BatchRequest = t.Manager = t.Session = t.Request = t.Common = t.Api = void 0;
const i = o(23464);
Object.defineProperty(t, "Manager", {

    enumerable: !0,
    get: function () {

        return i.Manager
    }
});
const n = o(48711);
Object.defineProperty(t, "Session", {

    enumerable: !0,
    get: function () {

        return n.Session
    }
});
const r = o(46382);
Object.defineProperty(t, "Request", {

    enumerable: !0,
    get: function () {

        return r.Request
    }
}),
Object.defineProperty(t, "IMessage", {

    enumerable: !0,
    get: function () {

        return r.IMessage
    }
});
const a = o(70498);
Object.defineProperty(t, "BatchRequest", {

    enumerable: !0,
    get: function () {

        return a.BatchRequest
    }
});
const s = o(17535),
l = o(81366),
c = o(30590),
d = o(98922);
t.Common = d;
const h = o(55173);
Object.defineProperty(t, "EntityTransactionType", {

    enumerable: !0,
    get: function () {

        return h.EntityTransactionType
    }
});
const u = o(40193);
Object.defineProperty(t, "FieldValueType", {

    enumerable: !0,
    get: function () {

        return u.FieldValueType
    }
});
const g = o(74106);
Object.defineProperty(t, "FieldValueWrapper", {

    enumerable: !0,
    get: function () {

        return g.FieldValueWrapper
    }
});
const p = {

    register: function (e) {

        const t = HSConstants.RequestType,
        o = [
            [t.Batch,
                a.BatchRequest],
            [t.Composite,
                s.CompositeRequest],
            [t.CompositeState,
                l.CompositeStateRequest],
            [t.Data,
                c.DataRequest]
        ];
    e.register(o)
}
};
t.Api = p
}
