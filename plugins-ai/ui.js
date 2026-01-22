/**
 * Module: UI
 * Original ID: 708888
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(367522);
t.UI = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.appCatalogManager = void 0
    }), [{

        key: "init",
        value: function(e) {

            this.appCatalogManager = e, "fp"   == =  HSApp.Config.TENANT  &&  this.appCatalogManager.registerCategoryConfig("aimoodboard", {

                productListNode: React.createElement(r.EnterPriseAiMoodBoardPage, null),
                disabledSearch: !0
            })
    }
}])
}()
}
