/**
 * Module: module_71107
 * Original ID: 71107
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(r(751224)),
o = n(r(332541)),
a = n(r(796219)),
s = n(r(587071)),
u = r(835874),
c = r(94440);
t.default = (0, u.createModel)({

    state: {

        loaded: !1,
        platform: "web",
        total: 0,
        hasMore: !1,
        commentList: [],
        hotCommitIdList: [],
        customEmojis: []
    },
reducers: {

    updateStates: function(e, t) {

        return (0, o.default)({
        }, e, t)
},
updateHotCommitIdList: function(e, t) {

    return (0, o.default)({
    }, e, {

    hotCommitIdList: t
})
},
updateCommentList: function(e, t) {

    return (0, o.default)({
    }, e, {

    commentList: t
})
},
addTotal: function(e, t) {

    return (0, o.default)({
    }, e, {

    total: e.total + t
})
},
replaceRootComment: function(e, t) {

    var r = JSON.parse(JSON.stringify(e.commentList));
    return r.forEach((function(e, n) {

        e.commentId   == =  t.commentId  &&  (r[n] = (0, o.default)({
        }, e, t))
})), (0, o.default)({
}, e, {

commentList: r
})
},
replaceChildComment: function(e, t) {

    var r = JSON.parse(JSON.stringify(e.commentList));
    return r.forEach((function(e) {

        e.commentId   == =  t.rootCommentId  &&  (e.childCommentList = e.childCommentList.map((function(e) {

            return e.commentId   == =  t.commentId ? (0, o.default)({
            }, e, t) : e
    })))
})), (0, o.default)({
}, e, {

commentList: r
})
}
},
effects: function() {

    return {

        querySystemConfig: function(e, t) {

            var r = this;
            return (0, i.default)(a.default.mark((function n() {

                var i;
                return a.default.wrap((function(n) {

                    for (;;) switch (n.prev = n.next) {

                        case 0:
                        return void 0   == =  e  &&  (e = {
                        }), n.next = 1, (0, c.getSystemConfig)({

                        clientInfo: JSON.stringify({

                            platform: t.comment.platform,
                            language: s.default.language  ||  "en_US"
                        }),
                    keyList: JSON.stringify(["commentLogo", "commentLength", "commentGuide", "emoji", "commentTopCount"])
                });
            case 1:
            (i = n.sent).emoji  &&  r.updateStates({

                emoji: i.emoji
            });
        case 2:
        case "end":
        return n.stop()
    }
}), n)
})))()
},
initCommentList: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, u, l, p, f, d, h, m, _;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return void 0   == =  e  &&  (e = {
                }), u = e.pageSize  ||  10, n.next = 1, (0, c.getCommentList)((0, o.default)({

                clientInfo: JSON.stringify({

                    platform: t.comment.platform,
                    language: s.default.language  ||  "en_US"
                }),
            pageNo: 0,
            pageSize: u,
            queryChildCommentCount: 1
        }, e));
    case 1:
    l = n.sent, p = l.data, null  ! ==   (i = e)  &&  void 0  ! ==   i  &&  i.includeReplyToComment  &&  p.forEach((function(e) {

        e.childCommentList.forEach((function(t) {

            t.replyToComment  &&  e.childCommentList.unshift(t.replyToComment)
        })), e.childCommentList.sort((function(e, t) {

        return (Number(e.createTime)  ||  0) - (Number(t.createTime)  ||  0)
    }))
})), (null  ==  p ? void 0 : p.length)  >=  1 ? (r.updateStates({

loaded: !0,
total: null   == =  (f = l.paging)  ||  void 0   == =  f ? void 0 : f.total,
hasMore: null   == =  (d = l.paging)  ||  void 0   == =  d ? void 0 : d.hasMore,
commentList: p
}), h = p.filter((function(e) {

return e.hotItem
})).map((function(e) {

return e.commentId
})), r.updateHotCommitIdList(h)) : r.updateStates({

loaded: !0,
total: null   == =  (m = l.paging)  ||  void 0   == =  m ? void 0 : m.total,
hasMore: null   == =  (_ = l.paging)  ||  void 0   == =  _ ? void 0 : _.hasMore,
commentList: []
});
case 2:
case "end":
return n.stop()
}
}), n)
})))()
},
queryMoreCommentList: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, u, l, p, f, d, h, m;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return void 0   == =  e  &&  (e = {
                }), u = (0, o.default)({

                clientInfo: JSON.stringify({

                    platform: t.comment.platform,
                    language: s.default.language  ||  "en_US"
                }),
            pageNo: 0,
            pageSize: 10,
            queryChildCommentCount: 1
        }, e), (null  ==  (l = JSON.parse(JSON.stringify(t.comment.commentList))) ? void 0 : l.length)  >=  1  &&  (p = null  ==  l ? void 0 : l[(null  ==  l ? void 0 : l.length) - 1], u.lastCommentId = null  ==  p ? void 0 : p.commentId, u.lastCommentCreated = null  ==  p ? void 0 : p.createTime), t.comment.hotCommitIdList.length  >=  1  &&  (u.hotItemIdList = JSON.stringify(t.comment.hotCommitIdList)), n.next = 1, (0, c.getCommentList)(u);
    case 1:
    f = n.sent, (null   == =  (i = f.data)  ||  void 0   == =  i ? void 0 : i.length)  >=  1 ? (h = l.concat(f.data), r.updateStates({

        hasMore: null   == =  (d = f.paging)  ||  void 0   == =  d ? void 0 : d.hasMore,
        commentList: h
    })) : null  !=  f  &&  f.paging  &&  r.updateStates({

    hasMore: null   == =  (m = f.paging)  ||  void 0   == =  m ? void 0 : m.hasMore
});
case 2:
case "end":
return n.stop()
}
}), n)
})))()
},
queryCommentInfo: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, u;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return n.next = 1, (0, c.getCommentInfo)({

                    clientInfo: JSON.stringify({

                        platform: t.comment.platform,
                        language: s.default.language  ||  "en_US"
                    }),
                commentIdList: JSON.stringify([e.commentId]),
                includeDeleted: !1
            });
        case 1:
        o = n.sent, (null   == =  (i = o.result)  ||  void 0   == =  i ? void 0 : i.length)  >=  1  &&  (u = o.result[0], e.rootCommentId ? r.replaceChildComment(u) : r.replaceRootComment(u));
        case 2:
        case "end":
        return n.stop()
    }
}), n)
})))()
},
updateCommentInfo: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                t.comment.commentList.includes((function(t) {

                    return t.commentId   == =  e.commentId
                })) ? r.replaceRootComment(e) : r.replaceChildComment(e);
            case 1:
            case "end":
            return n.stop()
        }
}), n)
})))()
},
initReplyByComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, u;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return i = {

                    clientInfo: JSON.stringify({

                        platform: t.comment.platform,
                        language: s.default.language  ||  "en_US"
                    }),
                rootCommentId: e.rootCommentId,
                pageNo: 0,
                pageSize: 10
            }, e.localChildTotal  &&  (i.pageSize = e.localChildTotal), n.next = 1, (0, c.getReplyByComment)(i);
        case 1:
        (o = n.sent).data  &&  (null  ==  (u = JSON.parse(JSON.stringify(t.comment.commentList)))  ||  u.forEach((function(t) {

            t.commentId   == =  e.rootCommentId  &&  (t.childCommentList = o.data, t.hasMoreChild = o.paging.hasMore)
        })), r.updateCommentList(u));
    case 2:
    case "end":
    return n.stop()
}
}), n)
})))()
},
insertCommentToRootComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, u, l, p, f, d, h;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return i = JSON.stringify({

                    platform: t.comment.platform,
                    language: s.default.language  ||  "en_US"
                }), n.next = 1, (0, c.getCommentInfo)({

                clientInfo: i,
                commentIdList: JSON.stringify(e.commentIdList),
                includeDeleted: !0
            });
        case 1:
        if (o = n.sent, !(u = null  ==  o ? void 0 : o.result)) {

            n.next = 3;
            break
        }
    if (l = JSON.parse(JSON.stringify(t.comment.commentList)), p = l.find((function(t) {

        return t.commentId   == =  e.rootCommentId
    }))) {

    n.next = 2;
    break
}
return n.abrupt("return");
case 2:
p.childCommentList  ||  (p.childCommentList = []), u.forEach((function(e) {

    return e.isInsert = !0
})), f = [].concat(p.childCommentList), d = f.length, "start"   == =  e.indexCommentId ? d = 0 : e.indexCommentId  &&  -1  ! ==   (h = f.findIndex((function(t) {

return t.commentId   == =  e.indexCommentId
})))  &&  (d = h + 1), f.splice.apply(f, [d, 0].concat(u)), p.childCommentList = f, p.childCommentTotal = (p.childCommentTotal  ||  0) + u.length, r.updateCommentList(l), r.addTotal(e.commentIdList.length);
case 3:
case "end":
return n.stop()
}
}), n)
})))()
},
insertCommentItems: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                i = JSON.parse(JSON.stringify(t.comment.commentList  ||  [])), o = 0, e.forEach((function(e) {

                    var t;
                    if (!e.commentId  &&  !i.some((function(t) {

                        return t.commentId   == =  e.comment.commentId
                    }))) return i.unshift(e.comment), void(o  +=  1);
                var r = -1,
                n = i.find((function(t) {

                    var n;
                    return t.commentId   == =  e.commentId ? (r = -1, !0) : -1  ! ==   (r = null   == =  (n = t.childCommentList  ||  [])  ||  void 0   == =  n ? void 0 : n.findIndex((function(t) {

                        return t.commentId   == =  e.commentId
                    })))  ||  void 0
            }));
        if (n  &&  (null   == =  (t = n.childCommentList)  ||  void 0   == =  t  ||  !t.some((function(t) {

            return t.commentId   == =  e.comment.commentId
        })))) {

        var a = n.childCommentList  ||  []; - 1   == =  r ? r = 0 : r  +=  1, a.splice(r, 0, e.comment);
        var s = a.findIndex((function(e) {

            return e.generateReplyWaiting
        }));
    s > -1  &&  "HomeSeek"   == =  e.comment.source ? (a.splice(s, 1), n.childCommentTotal = n.childCommentTotal  ||  0) : (o  +=  1, n.childCommentTotal = (n.childCommentTotal  ||  0) + 1), n.childCommentList = a
}
})), r.updateCommentList(i), r.addTotal(o);
case 1:
case "end":
return n.stop()
}
}), n)
})))()
},
insertCommentItemToRootComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, s, u, c, l;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (!(i = e.commentList)) {

                    n.next = 2;
                    break
                }
            if (o = JSON.parse(JSON.stringify(t.comment.commentList)), s = o.find((function(t) {

                return t.commentId   == =  e.rootCommentId
            }))) {

            n.next = 1;
            break
        }
    return n.abrupt("return");
    case 1:
    s.childCommentList  ||  (s.childCommentList = []), i.forEach((function(e) {

        return e.isInsert = !0
    })), u = [].concat(s.childCommentList), c = u.length, "start"   == =  e.indexCommentId ? c = 0 : e.indexCommentId  &&  -1  ! ==   (l = u.findIndex((function(t) {

    return t.commentId   == =  e.indexCommentId
})))  &&  (c = l + 1), u.splice.apply(u, [c, 0].concat(i)), s.childCommentList = u, s.childCommentTotal = (s.childCommentTotal  ||  0) + i.length, r.updateCommentList(o), r.addTotal(e.commentList.length);
case 2:
case "end":
return n.stop()
}
}), n)
})))()
},
insertCommentItemToComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, s, u;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (null  !=  (i = e.commentList)  &&  i.length) {

                    n.next = 1;
                    break
                }
            return n.abrupt("return");
            case 1:
            o = JSON.parse(JSON.stringify(t.comment.commentList)), i.forEach((function(e) {

                var t;
                e.isInsert = !0, e.childCommentTotal = (null   == =  (t = e.childCommentList)  ||  void 0   == =  t ? void 0 : t.length)  ||  0
            })), s = o.length, "start"   == =  e.indexCommentId ? s = 0 : e.indexCommentId  &&  -1  ! ==   (u = o.findIndex((function(t) {

            return t.commentId   == =  e.indexCommentId
        })))  &&  (s = u + 1), o.splice.apply(o, [s, 0].concat(i)), r.updateCommentList(o), r.addTotal(e.commentList.length);
    case 2:
    case "end":
    return n.stop()
}
}), n)
})))()
},
queryMoreReplyByComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, o, u, l, p, f;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return o = {

                    clientInfo: JSON.stringify({

                        platform: t.comment.platform,
                        language: s.default.language  ||  "en_US"
                    }),
                rootCommentId: e.commentId,
                removeCommentId: e.removeCommentId  ||  "",
                pageNo: 0,
                pageSize: e.pageSize  ||  6
            }, (null  ==  e  ||  null   == =  (i = e.childCommentList)  ||  void 0   == =  i ? void 0 : i.length)  >=  1  &&  (u = null  ==  e ? void 0 : e.childCommentList, l = [].concat(u).reverse().find((function(t) {

            return !t.isInsert  &&  t.commentId  ! ==   (null  ==  e ? void 0 : e.removeCommentId)
        })), o.lastCommentCreated = null  ==  l ? void 0 : l.createTime, o.lastCommentId = null  ==  l ? void 0 : l.commentId), n.next = 1, (0, c.getReplyByComment)(o);
    case 1:
    (p = n.sent).data  &&  (null  ==  (f = JSON.parse(JSON.stringify(t.comment.commentList)))  ||  f.forEach((function(t) {

        if (t.commentId   == =  e.commentId) {

            var r = p.data.filter((function(e) {

                var r;
                return !(null  ! ==   (r = t.childCommentList)  &&  void 0  ! ==   r  &&  r.some((function(t) {

                    return t.commentId   == =  e.commentId
                })))
        })),
    n = t.childCommentList.concat(r);
    t.childCommentList = n, t.hasMoreChild = p.paging.hasMore
}
})), r.updateCommentList(f));
case 2:
case "end":
return n.stop()
}
}), n)
})))()
},
deleteComment: function(e, t) {

    var r = this;
    return (0, i.default)(a.default.mark((function n() {

        var i, u;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return n.next = 1, (0, c.modifiedComment)({

                    clientInfo: JSON.stringify({

                        platform: t.comment.platform,
                        language: s.default.language  ||  "en_US"
                    }),
                commentId: e.commentId,
                action: "delete",
                platformSystem: t.comment.platform
            });
        case 1:
        n.sent.result  &&  (i = JSON.parse(JSON.stringify(t.comment.commentList)), e.rootCommentId ? (u = e.localChildTotal - 1, r.initReplyByComment((0, o.default)({
        }, e, {

        localChildTotal: u > 1 ? u : 1
    })), r.addTotal(-1)) : (i = i.filter((function(t) {

    return t.commentId  ! ==   e.commentId
})), r.updateCommentList(i), r.addTotal(-1)));
case 2:
case "end":
return n.stop()
}
}), n)
})))()
}
}
}
})
}
