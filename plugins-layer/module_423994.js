/**
 * Module: module_423994
 * Original ID: 423994
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.softCloth = t.group = t.content = void 0;
var a = i(n(797560)),
r = n(230269),
o = n(82652),
s = n(635589),
l = n(903596);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.softCloth = {

    name: "softCloth",
    isApplied: function(e) {

        return e.some((function(e) {

            return e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = t[0].seekId,
    i = [(0, r.getLockItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e)];
    return t.length > 1 ? i.concat([(0, r.getGroupItem)(e), (0, r.getDistributionItem)(e)]) : (i.push.apply(i, [(0, r.getReplaceItem)(e), (0, r.getFavoriteItem)(e)]), t[0].contentType.isTypeOf(HSCatalog.ContentTypeEnum.SoftClothCurtain) ? i.push({

        label: ResourceManager.getString("content_contextmenu_placesoftclothcurtain"),
        id: "place",
        src: o.SvgMap.place,
        order: 40,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        children: [{

                label: ResourceManager.getString("content_contextmenu_placesoftclothcurtain_soft"),
                onClick: function() {

                    l.Utils.softClothTrack(n, "light"), HSApp.Util.SoftCloth.simulateCloth(t[0], {

                        windType: HSApp.Util.SoftCloth.WindTypeEnum.Soft
                    })
            }
    }, {

    label: ResourceManager.getString("content_contextmenu_placesoftclothcurtain_medium"),
    onClick: function() {

        l.Utils.softClothTrack(n, "moderate"), HSApp.Util.SoftCloth.simulateCloth(t[0], {

            windType: HSApp.Util.SoftCloth.WindTypeEnum.Medium
        })
}
}, {

label: ResourceManager.getString("content_contextmenu_placesoftclothcurtain_strong"),
onClick: function() {

    l.Utils.softClothTrack(n, "strong"), HSApp.Util.SoftCloth.simulateCloth(t[0], {

        windType: HSApp.Util.SoftCloth.WindTypeEnum.Strong
    })
}
}]
}) : i.push({

label: ResourceManager.getString("content_contextmenu_softcloth"),
id: "place",
src: o.SvgMap.place,
order: 40,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
onClick: function() {

    l.Utils.softClothTrack(n), HSApp.Util.SoftCloth.simulateCloth(t[0])
}
}), i)
}
},
t.group = {

    name: "group",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Group
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = t[0],
    a = [(0, r.getDuplicateItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e)];
    return t.length > 1 ? (l.Utils.couldAlign(t)  &&  a.push((0, r.getAlignItem)(e)), a.concat([(0, r.getGroupItem)(e), (0, r.getDistributionItem)(e)])) : (a.push(c(c({
    }, r.flip), {
}, {

onClick: function() {

    var e = n.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.FlipGroup, [i]);
    e.execute(t)
}
}), (0, r.getArrayItem)(e), (0, r.getLockItem)(e)), a.push((0, r.getUnGroupItem)(e)), !adskUser.isLogin()  ||  !l.Utils.canFav(i)  ||  i  &&  i.metadata  &&  i.metadata.categories  &&  i.metadata.categories.length > 0  ||  a.push((0, r.getUploadGroupItem)(e)), a)
}
},
t.content = {

    name: "content",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Content
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = [(0, r.getDuplicateItem)(e),
        (0, r.getLockItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e)];
    return t.length > 1 ? (l.Utils.couldAlign(t)  &&  i.push((0, r.getAlignItem)(e)), i.concat([(0, r.getGroupItem)(e), (0, r.getDistributionItem)(e)])) : (i.push((0, r.getReplaceItem)(e), (0, r.getFlipItem)(e), (0, r.getSmartLayoutItem)(e), (0, r.getFavoriteItem)(e)), l.Utils.isFurnish(t)  &&  i.push((0, r.getArrayItem)(e)), n  &&  t[0].Class   == =  HSConstants.ModelClass.NgContent  &&  i.push((0, r.getScaleItem)(e)), i)
}
}
}
