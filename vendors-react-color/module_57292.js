/**
 * Module: module_57292
 * Original ID: 57292
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useIsomorphicLayoutEffect = void 0;
var r = n(304883);
t.useIsomorphicLayoutEffect = "undefined"  !=  typeof window  &&  void 0  ! ==   window.document  &&  void 0  ! ==   window.document.createElement ? r.useLayoutEffect : r.useEffect
}
