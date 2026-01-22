/**
 * Module: module_97147
 * Original ID: 97147
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getDependsOnOwnProps = a,
t.wrapMapToPropsConstant = function(e) {

    return function(t, n) {

        var r = e(t, n);

        function a() {

            return r
        }
    return a.dependsOnOwnProps = !1,
    a
}
},
t.wrapMapToPropsFunc = function(e, t) {

    return function(t, n) {

        n.displayName;
        var r = function(e, t) {

            return r.dependsOnOwnProps ? r.mapToProps(e, t) : r.mapToProps(e)
        };
    return r.dependsOnOwnProps = !0,
    r.mapToProps = function(t, n) {

        r.mapToProps = e,
        r.dependsOnOwnProps = a(e);
        var o = r(t, n);
        return "function"  ==  typeof o  &&  (r.mapToProps = o, r.dependsOnOwnProps = a(o), o = r(t, n)),
        o
    },
r
}
};
r(n(18849));

function a(e) {

    return null  ! ==   e.dependsOnOwnProps  &&  void 0  ! ==   e.dependsOnOwnProps ? Boolean(e.dependsOnOwnProps) : 1  ! ==   e.length
}
}
