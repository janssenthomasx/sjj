/**
 * Module: module_845131
 * Original ID: 845131
 */

() => {

    THREE.GLTFLoader = function() {

        function e(e) {

            this.manager = void 0  ! ==   e ? e : THREE.DefaultLoadingManager
        }

    function t() {

        var e = {
        };
    return {

        get: function(t) {

            return e[t]
        },
    add: function(t, n) {

        e[t] = n
    },
remove: function(t) {

    delete e[t]
},
removeAll: function() {

    e = {
    }
}
}
}
e.prototype = {

    constructor: e,
    crossOrigin: "Anonymous",
    load: function(e, t, n, r) {

        var i = this,
        o = void 0  ! ==   this.path ? this.path : THREE.Loader.prototype.extractUrlBase(e),
        a = new THREE.FileLoader(i.manager);
        a.setResponseType("arraybuffer"),
        a.load(e, (function(e) {

            try {

                i.parse(e, o, t, r)
            } catch (e) {

            void 0  ! ==   r  &&  r(e.constructor   == =  Error ? e : new Error("THREE.GLTFLoader: Unable to parse model."))
        }
}), n, r)
},
setCrossOrigin: function(e) {

    this.crossOrigin = e
},
setPath: function(e) {

    this.path = e
},
parse: function(e, t, a, u) {

    var c,
    f = {
    };
"string"  ==  typeof e ? c = e : T(new Uint8Array(e, 0, 4))   == =  o ? (f[n.KHR_BINARY_GLTF] = new s(e), c = f[n.KHR_BINARY_GLTF].content) : c = T(new Uint8Array(e));
var d = JSON.parse(c);
void 0   == =  d.asset  ||  d.asset.version[0] < 2 ? u(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions  >= 2.0 are supported.")) : (d.extensionsUsed  &&  (d.extensionsUsed.indexOf(n.KHR_LIGHTS)  >=  0  &&  (f[n.KHR_LIGHTS] = new r(d)), d.extensionsUsed.indexOf(n.KHR_MATERIALS_COMMON)  >=  0  &&  (f[n.KHR_MATERIALS_COMMON] = new i(d)), d.extensionsUsed.indexOf(n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS)  >=  0  &&  (f[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS] = new l)), new j(d, f, {

    path: t  ||  this.path  ||  "",
    crossOrigin: this.crossOrigin,
    manager: this.manager
}).parse((function(e, t, n, r) {

a({

    scene: e,
    scenes: t,
    cameras: n,
    animations: r
})
}), u))
}
};
var n = {

    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_LIGHTS: "KHR_lights",
    KHR_MATERIALS_COMMON: "KHR_materials_common",
    KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS: "KHR_materials_pbrSpecularGlossiness"
};

function r(e) {

    this.name = n.KHR_LIGHTS,
    this.lights = {
    };
var t = (e.extensions  &&  e.extensions[n.KHR_LIGHTS]  ||  {
}).lights  ||  {
};
for (var r in t) {

    var i,
    o = t[r],
    a = (new THREE.Color).fromArray(o.color);
    switch (o.type) {

        case "directional":
        (i = new THREE.DirectionalLight(a)).position.set(0, 0, 1);
        break;
        case "point":
        i = new THREE.PointLight(a);
        break;
        case "spot":
        (i = new THREE.SpotLight(a)).position.set(0, 0, 1);
        break;
        case "ambient":
        i = new THREE.AmbientLight(a)
    }
i  &&  (void 0  ! ==   o.constantAttenuation  &&  (i.intensity = o.constantAttenuation), void 0  ! ==   o.linearAttenuation  &&  (i.distance = 1 / o.linearAttenuation), void 0  ! ==   o.quadraticAttenuation  &&  (i.decay = o.quadraticAttenuation), void 0  ! ==   o.fallOffAngle  &&  (i.angle = o.fallOffAngle), void 0  ! ==   o.fallOffExponent  &&  console.warn("THREE.GLTFLoader:: light.fallOffExponent not currently supported."), i.name = o.name  ||  "light_" + r, this.lights[r] = i)
}
}

function i(e) {

    this.name = n.KHR_MATERIALS_COMMON
}
i.prototype.getMaterialType = function(e) {

    switch (e.extensions[this.name].type) {

        case "commonBlinn":
        case "commonPhong":
        return THREE.MeshPhongMaterial;
        case "commonLambert":
        return THREE.MeshLambertMaterial;
        default:
        return THREE.MeshBasicMaterial
    }
},
i.prototype.extendParams = function(e, t, n) {

    var r = t.extensions[this.name],
    i = [],
    o = [];
    switch (r.type) {

        case "commonBlinn":
        case "commonPhong":
        o.push("diffuseFactor", "diffuseTexture", "specularFactor", "specularTexture", "shininessFactor");
        break;
        case "commonLambert":
        o.push("diffuseFactor", "diffuseTexture")
    }
var a = {
};
return o.forEach((function(e) {

    void 0  ! ==   r[e]  &&  (a[e] = r[e])
})),
void 0  ! ==   a.diffuseFactor  &&  (e.color = (new THREE.Color).fromArray(a.diffuseFactor), e.opacity = a.diffuseFactor[3]),
void 0  ! ==   a.diffuseTexture  &&  i.push(n.assignTexture(e, "map", a.diffuseTexture.index)),
void 0  ! ==   a.specularFactor  &&  (e.specular = (new THREE.Color).fromArray(a.specularFactor)),
void 0  ! ==   a.specularTexture  &&  i.push(n.assignTexture(e, "specularMap", a.specularTexture.index)),
void 0  ! ==   a.shininessFactor  &&  (e.shininess = a.shininessFactor),
Promise.all(i)
};
var o = "glTF",
a = 12,
u = {

    JSON: 1313821514,
    BIN: 5130562
};

function s(e) {

    this.name = n.KHR_BINARY_GLTF,
    this.content = null,
    this.body = null;
    var t = new DataView(e, 0, a);
    if (this.header = {

        magic: T(new Uint8Array(e.slice(0, 4))),
        version: t.getUint32(4, !0),
        length: t.getUint32(8, !0)
    }, this.header.magic  ! ==   o) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected. Use GLTFLoader instead.");
for (var r = new DataView(e, a), i = 0; i < r.byteLength;) {

    var s = r.getUint32(i, !0);
    i  +=  4;
    var l = r.getUint32(i, !0);
    if (i  +=  4, l   == =  u.JSON) {

        var c = new Uint8Array(e, a + i, s);
        this.content = T(c)
    } else if (l   == =  u.BIN) {

    var f = a + i;
    this.body = e.slice(f, f + s)
}
i  +=  s
}
if (null   == =  this.content) throw new Error("THREE.GLTFLoader: JSON content not found.")
}

function l() {

    return {

        name: n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS,
        specularGlossinessParams: ["color",
            "map",
            "lightMap",
            "lightMapIntensity",
            "aoMap",
            "aoMapIntensity",
            "emissive",
            "emissiveIntensity",
            "emissiveMap",
            "bumpMap",
            "bumpScale",
            "normalMap",
            "displacementMap",
            "displacementScale",
            "displacementBias",
            "specularMap",
            "specular",
            "glossinessMap",
            "glossiness",
            "alphaMap",
            "envMap",
            "envMapIntensity",
            "refractionRatio"],
        getMaterialType: function() {

            return THREE.ShaderMaterial
        },
    extendParams: function(e, t, n) {

        var r = t.extensions[this.name],
        i = THREE.ShaderLib.standard,
        o = THREE.UniformsUtils.clone(i.uniforms),
        a = ["#ifdef USE_SPECULARMAP",
            "\tuniform sampler2D specularMap;",
            "#endif"].join("\n"),
        u = ["#ifdef USE_GLOSSINESSMAP",
            "\tuniform sampler2D glossinessMap;",
            "#endif"].join("\n"),
        s = ["vec3 specularFactor = specular;
            ",
            "#ifdef USE_SPECULARMAP",
            "\tvec4 texelSpecular = texture2D( specularMap, vUv );
            ",
            "\t// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture",
            "\tspecularFactor  *=  texelSpecular.rgb;
            ",
            "#endif"].join("\n"),
        l = ["float glossinessFactor = glossiness;
            ",
            "#ifdef USE_GLOSSINESSMAP",
            "\tvec4 texelGlossiness = texture2D( glossinessMap, vUv );
            ",
            "\t// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture",
            "\tglossinessFactor  *=  texelGlossiness.a;
            ",
            "#endif"].join("\n"),
        c = ["PhysicalMaterial material;
            ",
            "material.diffuseColor = diffuseColor.rgb;
            ",
            "material.specularRoughness = clamp( 1.0 - glossinessFactor, 0.04, 1.0 );
            ",
            "material.specularColor = specularFactor.rgb;
            "].join("\n"),
        f = i.fragmentShader.replace("#include <specularmap_fragment>", "").replace("uniform float roughness;", "uniform vec3 specular;").replace("uniform float metalness;", "uniform float glossiness;").replace("#include <roughnessmap_pars_fragment>", a).replace("#include <metalnessmap_pars_fragment>", u).replace("#include <roughnessmap_fragment>", s).replace("#include <metalnessmap_fragment>", l).replace("#include <lights_physical_fragment>", c);
        delete o.roughness,
        delete o.metalness,
        delete o.roughnessMap,
        delete o.metalnessMap,
        o.specular = {

            value: (new THREE.Color).setHex(1118481)
        },
    o.glossiness = {

        value: .5
    },
o.specularMap = {

    value: null
},
o.glossinessMap = {

    value: null
},
e.vertexShader = i.vertexShader,
e.fragmentShader = f,
e.uniforms = o,
e.defines = {

    STANDARD: ""
},
e.color = new THREE.Color(1, 1, 1),
e.opacity = 1;
var d = [];
if (Array.isArray(r.diffuseFactor)) {

    var p = r.diffuseFactor;
    e.color.fromArray(p),
    e.opacity = p[3]
}
if (void 0  ! ==   r.diffuseTexture  &&  d.push(n.assignTexture(e, "map", r.diffuseTexture.index)), e.emissive = new THREE.Color(0, 0, 0), e.glossiness = void 0  ! ==   r.glossinessFactor ? r.glossinessFactor : 1, e.specular = new THREE.Color(1, 1, 1), Array.isArray(r.specularFactor)  &&  e.specular.fromArray(r.specularFactor), void 0  ! ==   r.specularGlossinessTexture) {

    var h = r.specularGlossinessTexture.index;
    d.push(n.assignTexture(e, "glossinessMap", h)),
    d.push(n.assignTexture(e, "specularMap", h))
}
return Promise.all(d)
},
createMaterial: function(e) {

    var t = new THREE.ShaderMaterial({

        defines: e.defines,
        vertexShader: e.vertexShader,
        fragmentShader: e.fragmentShader,
        uniforms: e.uniforms,
        fog: !0,
        lights: !0,
        opacity: e.opacity,
        transparent: e.transparent
    });
return t.isGLTFSpecularGlossinessMaterial = !0,
t.color = e.color,
t.map = void 0   == =  e.map ? null : e.map,
t.lightMap = null,
t.lightMapIntensity = 1,
t.aoMap = void 0   == =  e.aoMap ? null : e.aoMap,
t.aoMapIntensity = 1,
t.emissive = e.emissive,
t.emissiveIntensity = 1,
t.emissiveMap = void 0   == =  e.emissiveMap ? null : e.emissiveMap,
t.bumpMap = void 0   == =  e.bumpMap ? null : e.bumpMap,
t.bumpScale = 1,
t.normalMap = void 0   == =  e.normalMap ? null : e.normalMap,
e.normalScale  &&  (t.normalScale = e.normalScale),
t.displacementMap = null,
t.displacementScale = 1,
t.displacementBias = 0,
t.specularMap = void 0   == =  e.specularMap ? null : e.specularMap,
t.specular = e.specular,
t.glossinessMap = void 0   == =  e.glossinessMap ? null : e.glossinessMap,
t.glossiness = e.glossiness,
t.alphaMap = null,
t.envMap = void 0   == =  e.envMap ? null : e.envMap,
t.envMapIntensity = 1,
t.refractionRatio = .98,
t.extensions.derivatives = !0,
t
},
cloneMaterial: function(e) {

    var t = e.clone();
    t.isGLTFSpecularGlossinessMaterial = !0;
    for (var n = this.specularGlossinessParams, r = 0; r < n.length; r++) t[n[r]] = e[n[r]];
    return t
},
refreshUniforms: function(e, t, n, r, i, o) {

    var a,
    u,
    s,
    l = i.uniforms,
    c = i.defines;
    if (l.opacity.value = i.opacity, l.diffuse.value.copy(i.color), l.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity), l.map.value = i.map, l.specularMap.value = i.specularMap, l.alphaMap.value = i.alphaMap, l.lightMap.value = i.lightMap, l.lightMapIntensity.value = i.lightMapIntensity, l.aoMap.value = i.aoMap, l.aoMapIntensity.value = i.aoMapIntensity, i.map ? a = i.map : i.specularMap ? a = i.specularMap : i.displacementMap ? a = i.displacementMap : i.normalMap ? a = i.normalMap : i.bumpMap ? a = i.bumpMap : i.glossinessMap ? a = i.glossinessMap : i.alphaMap ? a = i.alphaMap : i.emissiveMap  &&  (a = i.emissiveMap), void 0  ! ==   a)
    if (a.isWebGLRenderTarget  &&  (a = a.texture), void 0  ! ==   a.matrix) {

        if (!0   == =  a.matrixAutoUpdate) {

            u = a.offset,
            s = a.repeat;
            var f = a.rotation,
            d = a.center;
            a.matrix.setUvTransform(u.x, u.y, s.x, s.y, f, d.x, d.y)
        }
    l.uvTransform.value.copy(a.matrix)
} else u = a.offset,
s = a.repeat,
l.offsetRepeat.value.set(u.x, u.y, s.x, s.y);
l.envMap.value = i.envMap,
l.envMapIntensity.value = i.envMapIntensity,
l.flipEnvMap.value = i.envMap  &&  i.envMap.isCubeTexture ? -1 : 1,
l.refractionRatio.value = i.refractionRatio,
l.specular.value.copy(i.specular),
l.glossiness.value = i.glossiness,
l.glossinessMap.value = i.glossinessMap,
l.emissiveMap.value = i.emissiveMap,
l.bumpMap.value = i.bumpMap,
l.normalMap.value = i.normalMap,
l.displacementMap.value = i.displacementMap,
l.displacementScale.value = i.displacementScale,
l.displacementBias.value = i.displacementBias,
null  ! ==   l.glossinessMap.value  &&  void 0   == =  c.USE_GLOSSINESSMAP  &&  (c.USE_GLOSSINESSMAP = "", c.USE_ROUGHNESSMAP = ""),
null   == =  l.glossinessMap.value  &&  void 0  ! ==   c.USE_GLOSSINESSMAP  &&  (delete c.USE_GLOSSINESSMAP, delete c.USE_ROUGHNESSMAP)
}
}
}
var c = 0,
f = 1,
d = 2,
p = 3,
h = 4,
v = 5,
m = 6,
g = (THREE.Matrix3, THREE.Matrix4, THREE.Vector2, THREE.Vector3, THREE.Vector4, THREE.Texture, {

    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array
}),
b = {

    9728: THREE.NearestFilter,
    9729: THREE.LinearFilter,
    9984: THREE.NearestMipMapNearestFilter,
    9985: THREE.LinearMipMapNearestFilter,
    9986: THREE.NearestMipMapLinearFilter,
    9987: THREE.LinearMipMapLinearFilter
},
y = {

    33071: THREE.ClampToEdgeWrapping,
    33648: THREE.MirroredRepeatWrapping,
    10497: THREE.RepeatWrapping
},
A = {

    6406: THREE.AlphaFormat,
    6407: THREE.RGBFormat,
    6408: THREE.RGBAFormat,
    6409: THREE.LuminanceFormat,
    6410: THREE.LuminanceAlphaFormat
},
_ = {

    5121: THREE.UnsignedByteType,
    32819: THREE.UnsignedShort4444Type,
    32820: THREE.UnsignedShort5551Type,
    33635: THREE.UnsignedShort565Type
},
w = (THREE.BackSide, THREE.FrontSide, THREE.NeverDepth, THREE.LessDepth, THREE.EqualDepth, THREE.LessEqualDepth, THREE.GreaterEqualDepth, THREE.NotEqualDepth, THREE.GreaterEqualDepth, THREE.AlwaysDepth, THREE.AddEquation, THREE.SubtractEquation, THREE.ReverseSubtractEquation, THREE.ZeroFactor, THREE.OneFactor, THREE.SrcColorFactor, THREE.OneMinusSrcColorFactor, THREE.SrcAlphaFactor, THREE.OneMinusSrcAlphaFactor, THREE.DstAlphaFactor, THREE.OneMinusDstAlphaFactor, THREE.DstColorFactor, THREE.OneMinusDstColorFactor, THREE.SrcAlphaSaturateFactor, {

    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16
}),
x = {

    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences"
},
E = {

    CATMULLROMSPLINE: THREE.InterpolateSmooth,
    CUBICSPLINE: THREE.InterpolateSmooth,
    LINEAR: THREE.InterpolateLinear,
    STEP: THREE.InterpolateDiscrete
},
S = "OPAQUE",
O = "MASK";

function M(e, t, n) {

    if (!e) return Promise.resolve();
    var r,
    i = [];
    if ("[object Array]"   == =  Object.prototype.toString.call(e)) {

        r = [];
        for (var o = e.length, a = 0; a < o; a++) {

            (s = t.call(n  ||  this, e[a], a))  &&  (s instanceof Promise ? s = s.then(function(e, t) {

                r[e] = t
            }.bind(this, a)) : r[a] = s, i.push(s))
    }
} else
for (var u in r = {
}, e) {

var s;
if (e.hasOwnProperty(u))(s = t.call(n  ||  this, e[u], u))  &&  (s instanceof Promise ? s = s.then(function(e, t) {

    r[e] = t
}.bind(this, u)) : r[u] = s, i.push(s))
}
return Promise.all(i).then((function() {

    return r
}))
}

function P(e, t) {

    return "string"  !=  typeof e  ||  ""   == =  e ? "" : /^(https?:)?\/\//i.test(e)  ||  /^data:.*,
    .*$/i.test(e)  ||  /^blob:.*$/i.test(e) ? e : t + e
}

function T(e) {

    if (void 0  ! ==   window.TextDecoder) return (new TextDecoder).decode(e);
    for (var t = "", n = 0, r = e.length; n < r; n++) t  +=  String.fromCharCode(e[n]);
    return t
}

function C(e, t, n, r) {

    var i = e.geometry,
    o = e.material,
    a = n.targets,
    u = i.morphAttributes;
    u.position = [],
    u.normal = [],
    o.morphTargets = !0;
    for (var s = 0, l = a.length; s < l; s++) {

        var c,
        f,
        d = a[s],
        p = "morphTarget" + s;
        if (void 0  ! ==   d.POSITION) {

            c = r.accessors[d.POSITION].clone();
            for (var h = i.attributes.position, v = 0, m = c.count; v < m; v++) c.setXYZ(v, c.getX(v) + h.getX(v), c.getY(v) + h.getY(v), c.getZ(v) + h.getZ(v))
        } else i.attributes.position  &&  (c = i.attributes.position.clone());
    if (void 0  ! ==   c  &&  (c.name = p, u.position.push(c)), void 0  ! ==   d.NORMAL) {

        o.morphNormals = !0,
        f = r.accessors[d.NORMAL].clone();
        var g = i.attributes.normal;
        for (v = 0, m = f.count; v < m; v++) f.setXYZ(v, f.getX(v) + g.getX(v), f.getY(v) + g.getY(v), f.getZ(v) + g.getZ(v))
    } else void 0  ! ==   i.attributes.normal  &&  (f = i.attributes.normal.clone());
void 0  ! ==   f  &&  (f.name = p, u.normal.push(f))
}
if (e.updateMorphTargets(), void 0  ! ==   t.weights)
for (s = 0, l = t.weights.length; s < l; s++) e.morphTargetInfluences[s] = t.weights[s]
}

function j(e, n, r) {

    this.json = e  ||  {
    },
this.extensions = n  ||  {
},
this.options = r  ||  {
},
this.cache = new t,
this.textureLoader = new THREE.TextureLoader(this.options.manager),
this.textureLoader.setCrossOrigin(this.options.crossOrigin),
this.fileLoader = new THREE.FileLoader(this.options.manager),
this.fileLoader.setResponseType("arraybuffer")
}
return j.prototype._withDependencies = function(e) {

    for (var t = {
    }, n = 0; n < e.length; n++) {

    var r = e[n],
    i = "load" + r.charAt(0).toUpperCase() + r.slice(1),
    o = this.cache.get(r);
    if (void 0  ! ==   o) t[r] = o;
    else if (this[i]) {

        var a = this[i]();
        this.cache.add(r, a),
        t[r] = a
    }
}
return M(t, (function(e) {

    return e
}))
},
j.prototype.parse = function(e, t) {

    var n = this.json,
    r = this;
    this.cache.removeAll(),
    this._withDependencies(["scenes", "animations"]).then((function(i) {

        var o = i.scenes  ||  [],
        a = o[n.scene  ||  0],
        u = i.animations  ||  [];
        r.getDependencies("camera").then((function(t) {

            e(a, o, t, u)
        })).catch(t)
})).catch(t)
},
j.prototype.getDependency = function(e, t) {

    var n = e + ":" + t,
    r = this.cache.get(n);
    r  ||  (r = this["load" + e.charAt(0).toUpperCase() + e.slice(1)](t), this.cache.add(n, r));
    return r
},
j.prototype.getDependencies = function(e) {

    var t = this,
    n = this.json[e + "s"]  ||  [];
    return Promise.all(n.map((function(n, r) {

        return t.getDependency(e, r)
    })))
},
j.prototype.loadBuffer = function(e) {

    var t = this.json.buffers[e],
    r = this.fileLoader;
    if (t.type  &&  "arraybuffer"  ! ==   t.type) throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
    if (void 0   == =  t.uri  &&  0   == =  e) return Promise.resolve(this.extensions[n.KHR_BINARY_GLTF].body);
    var i = this.options;
    return new Promise((function(e, n) {

        r.load(P(t.uri, i.path), e, void 0, (function() {

            n(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'))
        }))
}))
},
j.prototype.loadBufferView = function(e) {

    var t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then((function(e) {

        var n = t.byteLength  ||  0,
        r = t.byteOffset  ||  0;
        return e.slice(r, r + n)
    }))
},
j.prototype.loadAccessors = function() {

    var e = this,
    t = this.json;
    return M(t.accessors, (function(n) {

        return e.getDependency("bufferView", n.bufferView).then((function(e) {

            var r, i = w[n.type],
            o = g[n.componentType],
            a = o.BYTES_PER_ELEMENT,
            u = a * i,
            s = t.bufferViews[n.bufferView].byteStride,
            l = !0   == =  n.normalized;
            if (s  &&  s  ! ==   u) {

                r = new o(e);
                var c = new THREE.InterleavedBuffer(r, s / a);
                return new THREE.InterleavedBufferAttribute(c, i, n.byteOffset / a, l)
            }
        return r = new o(e, n.byteOffset, n.count * i), new THREE.BufferAttribute(r, i, l)
    }))
}))
},
j.prototype.loadTexture = function(e) {

    var t = this.json,
    n = this.options,
    r = this.textureLoader,
    i = window.URL  ||  window.webkitURL,
    o = t.textures[e],
    a = t.images[o.source],
    u = a.uri,
    s = !1;
    return void 0  ! ==   a.bufferView  &&  (u = this.getDependency("bufferView", a.bufferView).then((function(e) {

        s = !0;
        var t = new Blob([e], {

            type: a.mimeType
        });
    return u = i.createObjectURL(t)
}))),
Promise.resolve(u).then((function(e) {

    var t = THREE.Loader.Handlers.get(e)  ||  r;
    return new Promise((function(r, i) {

        t.load(P(e, n.path), r, void 0, i)
    }))
})).then((function(e) {

!0   == =  s  &&  i.revokeObjectURL(u), e.flipY = !1, void 0  ! ==   o.name  &&  (e.name = o.name), e.format = void 0  ! ==   o.format ? A[o.format] : THREE.RGBAFormat, void 0  ! ==   o.internalFormat  &&  e.format  ! ==   A[o.internalFormat]  &&  console.warn("THREE.GLTFLoader: Three.js does not support texture internalFormat which is different from texture format. internalFormat will be forced to be the same value as format."), e.type = void 0  ! ==   o.type ? _[o.type] : THREE.UnsignedByteType;
var n = (t.samplers  ||  {
})[o.sampler]  ||  {
};
return e.magFilter = b[n.magFilter]  ||  THREE.LinearFilter, e.minFilter = b[n.minFilter]  ||  THREE.LinearMipMapLinearFilter, e.wrapS = y[n.wrapS]  ||  THREE.RepeatWrapping, e.wrapT = y[n.wrapT]  ||  THREE.RepeatWrapping, e
}))
},
j.prototype.assignTexture = function(e, t, n) {

    return this.getDependency("texture", n).then((function(n) {

        e[t] = n
    }))
},
j.prototype.loadMaterials = function() {

    var e = this,
    t = this.json,
    r = this.extensions;
    return M(t.materials, (function(t) {

        var i, o = {
        },
    a = t.extensions  ||  {
    },
u = [];
if (a[n.KHR_MATERIALS_COMMON]) {

    var s = r[n.KHR_MATERIALS_COMMON];
    i = s.getMaterialType(t), u.push(s.extendParams(o, t, e))
} else if (a[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS]) {

var l = r[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS];
i = l.getMaterialType(t), u.push(l.extendParams(o, t, e))
} else if (void 0  ! ==   t.pbrMetallicRoughness) {

i = THREE.MeshStandardMaterial;
var c = t.pbrMetallicRoughness;
if (o.color = new THREE.Color(1, 1, 1), o.opacity = 1, Array.isArray(c.baseColorFactor)) {

    var f = c.baseColorFactor;
    o.color.fromArray(f), o.opacity = f[3]
}
if (void 0  ! ==   c.baseColorTexture  &&  u.push(e.assignTexture(o, "map", c.baseColorTexture.index)), o.metalness = void 0  ! ==   c.metallicFactor ? c.metallicFactor : 1, o.roughness = void 0  ! ==   c.roughnessFactor ? c.roughnessFactor : 1, void 0  ! ==   c.metallicRoughnessTexture) {

    var d = c.metallicRoughnessTexture.index;
    u.push(e.assignTexture(o, "metalnessMap", d)), u.push(e.assignTexture(o, "roughnessMap", d))
}
} else i = THREE.MeshPhongMaterial;
!0   == =  t.doubleSided  &&  (o.side = THREE.DoubleSide);
var p = t.alphaMode  ||  S;
return p  ! ==   S ? (o.transparent = !0, p   == =  O  &&  (o.alphaTest = t.alphaCutoff  ||  .5)) : o.transparent = !1, void 0  ! ==   t.normalTexture  &&  (u.push(e.assignTexture(o, "normalMap", t.normalTexture.index)), o.normalScale = new THREE.Vector2(1, 1), void 0  ! ==   t.normalTexture.scale  &&  o.normalScale.set(t.normalTexture.scale, t.normalTexture.scale)), void 0  ! ==   t.occlusionTexture  &&  (u.push(e.assignTexture(o, "aoMap", t.occlusionTexture.index)), void 0  ! ==   t.occlusionTexture.strength  &&  (o.aoMapIntensity = t.occlusionTexture.strength)), void 0  ! ==   t.emissiveFactor  &&  (i   == =  THREE.MeshBasicMaterial ? o.color = (new THREE.Color).fromArray(t.emissiveFactor) : o.emissive = (new THREE.Color).fromArray(t.emissiveFactor)), void 0  ! ==   t.emissiveTexture  &&  (i   == =  THREE.MeshBasicMaterial ? u.push(e.assignTexture(o, "map", t.emissiveTexture.index)) : u.push(e.assignTexture(o, "emissiveMap", t.emissiveTexture.index))), Promise.all(u).then((function() {

    var e;
    return e = i   == =  THREE.ShaderMaterial ? r[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].createMaterial(o) : new i(o), void 0  ! ==   t.name  &&  (e.name = t.name), e.normalScale  &&  (e.normalScale.x = -e.normalScale.x), e.map  &&  (e.map.encoding = THREE.sRGBEncoding), e.emissiveMap  &&  (e.emissiveMap.encoding = THREE.sRGBEncoding), t.extras  &&  (e.userData = t.extras), e
}))
}))
},
j.prototype.loadGeometries = function(e) {

    return this._withDependencies(["accessors"]).then((function(t) {

        return M(e, (function(e) {

            var n = new THREE.BufferGeometry,
            r = e.attributes;
            for (var i in r) {

                var o = r[i];
                if (void 0   == =  o) return;
                var a = t.accessors[o];
                switch (i) {

                    case "POSITION":
                    n.addAttribute("position", a);
                    break;
                    case "NORMAL":
                    n.addAttribute("normal", a);
                    break;
                    case "TEXCOORD_0":
                    case "TEXCOORD0":
                    case "TEXCOORD":
                    n.addAttribute("uv", a);
                    break;
                    case "TEXCOORD_1":
                    n.addAttribute("uv2", a);
                    break;
                    case "COLOR_0":
                    case "COLOR0":
                    case "COLOR":
                    n.addAttribute("color", a);
                    break;
                    case "WEIGHTS_0":
                    case "WEIGHT":
                    n.addAttribute("skinWeight", a);
                    break;
                    case "JOINTS_0":
                    case "JOINT":
                    n.addAttribute("skinIndex", a)
                }
        }
    return void 0  ! ==   e.indices  &&  n.setIndex(t.accessors[e.indices]), n
}))
}))
},
j.prototype.loadMeshes = function() {

    var e = this,
    t = this.json,
    r = this.extensions;
    return this._withDependencies(["accessors", "materials"]).then((function(i) {

        return M(t.meshes, (function(t, o) {

            var a = new THREE.Group,
            u = t.primitives  ||  [];
            return e.loadGeometries(u).then((function(e) {

                for (var s = 0; s < u.length; s++) {

                    var l = u[s],
                    g = e[s],
                    b = void 0   == =  l.material ? new THREE.MeshStandardMaterial({

                        color: 16777215,
                        emissive: 0,
                        metalness: 1,
                        roughness: 1,
                        transparent: !1,
                        depthTest: !0,
                        side: THREE.FrontSide
                    }) : i.materials[l.material];
                b.aoMap  &&  void 0   == =  g.attributes.uv2  &&  void 0  ! ==   g.attributes.uv  &&  g.addAttribute("uv2", new THREE.BufferAttribute(g.attributes.uv.array, 2));
                var y, A = void 0  ! ==   g.attributes.color,
                _ = void 0   == =  g.attributes.normal;
                if (A  ||  _)
                if (b.isGLTFSpecularGlossinessMaterial) b = r[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].cloneMaterial(b);
                else b = b.clone();
                if (A  &&  (b.vertexColors = THREE.VertexColors, b.needsUpdate = !0), _  &&  (b.flatShading = !0), l.mode   == =  h  ||  void 0   == =  l.mode) y = new THREE.Mesh(g, b);
                else if (l.mode   == =  v)(y = new THREE.Mesh(g, b)).drawMode = THREE.TriangleStripDrawMode;
                else if (l.mode   == =  m)(y = new THREE.Mesh(g, b)).drawMode = THREE.TriangleFanDrawMode;
                else if (l.mode   == =  f) y = new THREE.LineSegments(g, b);
                else if (l.mode   == =  p) y = new THREE.Line(g, b);
                else if (l.mode   == =  d) y = new THREE.LineLoop(g, b);
                else {

                    if (l.mode  ! ==   c) throw new Error("THREE.GLTFLoader: Primitive mode unsupported: ", l.mode);
                    y = new THREE.Points(g, b)
                }
            if (y.name = t.name  ||  "mesh_" + o, void 0  ! ==   l.targets  &&  C(y, t, l, i), l.extras  &&  (y.userData = l.extras), !(u.length > 1)) return y;
            y.name  +=  "_" + s, a.add(y)
        }
    return a
}))
}))
}))
},
j.prototype.loadCamera = function(e) {

    var t,
    n = this.json.cameras[e],
    r = n[n.type];
    if (r) {

        if ("perspective"   == =  n.type) {

            var i = r.aspectRatio  ||  1,
            o = r.yfov * i;
            t = new THREE.PerspectiveCamera(THREE.Math.radToDeg(o), i, r.znear  ||  1, r.zfar  ||  2e6)
        } else "orthographic"   == =  n.type  &&  (t = new THREE.OrthographicCamera(r.xmag / -2, r.xmag / 2, r.ymag / 2, r.ymag / -2, r.znear, r.zfar));
    return void 0  ! ==   n.name  &&  (t.name = n.name),
    n.extras  &&  (t.userData = n.extras),
    Promise.resolve(t)
}
console.warn("THREE.GLTFLoader: Missing camera parameters.")
},
j.prototype.loadSkins = function() {

    var e = this.json;
    return this._withDependencies(["accessors"]).then((function(t) {

        return M(e.skins, (function(e) {

            return {

                joints: e.joints,
                inverseBindMatrices: t.accessors[e.inverseBindMatrices]
            }
    }))
}))
},
j.prototype.loadAnimations = function() {

    var e = this.json;
    return this._withDependencies(["accessors", "nodes"]).then((function(t) {

        return M(e.animations, (function(e, n) {

            for (var r = [], i = 0; i < e.channels.length; i++) {

                var o = e.channels[i],
                a = e.samplers[o.sampler];
                if (a) {

                    var u = o.target,
                    s = void 0  ! ==   u.node ? u.node : u.id,
                    l = void 0  ! ==   e.parameters ? e.parameters[a.input] : a.input,
                    c = void 0  ! ==   e.parameters ? e.parameters[a.output] : a.output,
                    f = t.accessors[l],
                    d = t.accessors[c],
                    p = t.nodes[s];
                    if (p) {

                        var h;
                        switch (p.updateMatrix(), p.matrixAutoUpdate = !0, x[u.path]) {

                            case x.weights:
                            h = THREE.NumberKeyframeTrack;
                            break;
                            case x.rotation:
                            h = THREE.QuaternionKeyframeTrack;
                            break;
                            default:
                            h = THREE.VectorKeyframeTrack
                        }
                    var v = p.name ? p.name : p.uuid;
                    "CATMULLROMSPLINE"   == =  a.interpolation  &&  console.warn("THREE.GLTFLoader: CATMULLROMSPLINE interpolation is not supported. Using CUBICSPLINE instead.");
                    var m = void 0  ! ==   a.interpolation ? E[a.interpolation] : THREE.InterpolateLinear,
                    g = [];
                    x[u.path]   == =  x.weights ? p.traverse((function(e) {

                        !0   == =  e.isMesh  &&  !0   == =  e.material.morphTargets  &&  g.push(e.name ? e.name : e.uuid)
                    })) : g.push(v);
                for (var b = 0, y = g.length; b < y; b++) r.push(new h(g[b] + "." + x[u.path], THREE.AnimationUtils.arraySlice(f.array, 0), THREE.AnimationUtils.arraySlice(d.array, 0), m))
            }
    }
}
s = void 0  ! ==   e.name ? e.name : "animation_" + n;
return new THREE.AnimationClip(s, void 0, r)
}))
}))
},
j.prototype.loadNodes = function() {

    var e = this.json,
    t = this.extensions,
    r = this,
    i = e.nodes  ||  [],
    o = e.skins  ||  [],
    a = {
    },
u = {
};
for (var s in o)
for (var l = o[s].joints, c = 0; c < l.length; ++c) i[l[c]].isBone = !0;
for (var f in i) {

    var d = i[f];
    void 0  ! ==   d.mesh  &&  (void 0   == =  a[d.mesh]  &&  (a[d.mesh] = u[d.mesh] = 0), a[d.mesh]++)
}
return r._withDependencies(["meshes", "skins", "cameras"]).then((function(i) {

    return M(e.nodes, (function(e) {

        if (!0   == =  e.isBone) return new THREE.Bone;
        if (void 0  ! ==   e.mesh) {

            var o = i.meshes[e.mesh].clone();
            return a[e.mesh] > 1  &&  (o.name  +=  "_instance_" + u[e.mesh]++), o
        }
    return void 0  ! ==   e.camera ? r.getDependency("camera", e.camera) : e.extensions  &&  e.extensions[n.KHR_LIGHTS]  &&  void 0  ! ==   e.extensions[n.KHR_LIGHTS].light ? t[n.KHR_LIGHTS].lights[e.extensions[n.KHR_LIGHTS].light] : new THREE.Object3D
})).then((function(t) {

return M(t, (function(n, r) {

    var o = e.nodes[r];
    if (void 0  ! ==   o.name  &&  (n.name = THREE.PropertyBinding.sanitizeNodeName(o.name)), o.extras  &&  (n.userData = o.extras), void 0  ! ==   o.matrix) {

        var a = new THREE.Matrix4;
        a.fromArray(o.matrix), n.applyMatrix(a)
    } else void 0  ! ==   o.translation  &&  n.position.fromArray(o.translation), void 0  ! ==   o.rotation  &&  n.quaternion.fromArray(o.rotation), void 0  ! ==   o.scale  &&  n.scale.fromArray(o.scale);
if (void 0  ! ==   o.skin) {

    for (var u = [], s = n.children.length > 0 ? n.children : [n], l = 0; l < s.length; l++) {

        var c = s[l],
        f = i.skins[o.skin],
        d = c.geometry,
        p = c.material;
        p.skinning = !0;
        var h = new THREE.SkinnedMesh(d, p);
        h.morphTargetInfluences = c.morphTargetInfluences, h.userData = c.userData, h.name = c.name;
        for (var v = [], m = [], g = 0, b = f.joints.length; g < b; g++) {

            var y = f.joints[g],
            A = t[y];
            if (A) {

                v.push(A);
                var _ = f.inverseBindMatrices.array,
                w = (new THREE.Matrix4).fromArray(_, 16 * g);
                m.push(w)
            } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', y)
    }
h.bind(new THREE.Skeleton(v, m), h.matrixWorld), u.push(h)
}
n.children.length > 0 ? (n.remove.apply(n, n.children), n.add.apply(n, u)) : n = u[0]
}
return n
}))
}))
}))
},
j.prototype.loadScenes = function() {

    var e = this.json,
    t = this.extensions;

    function r(t, n, i) {

        var o = i[t];
        n.add(o);
        var a = e.nodes[t];
        if (a.children)
        for (var u = a.children, s = 0, l = u.length; s < l; s++) {

            r(u[s], o, i)
        }
}
return this._withDependencies(["nodes"]).then((function(i) {

    return M(e.scenes, (function(e) {

        var o = new THREE.Scene;
        void 0  ! ==   e.name  &&  (o.name = e.name), e.extras  &&  (o.userData = e.extras);
        for (var a = e.nodes  ||  [], u = 0, s = a.length; u < s; u++) {

            r(a[u], o, i.nodes)
        }
    if (o.traverse((function(e) {

        e.material  &&  e.material.isGLTFSpecularGlossinessMaterial  &&  (e.onBeforeRender = t[n.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].refreshUniforms)
    })), e.extensions  &&  e.extensions[n.KHR_LIGHTS]  &&  void 0  ! ==   e.extensions[n.KHR_LIGHTS].light) {

    var l = t[n.KHR_LIGHTS].lights;
    o.add(l[e.extensions[n.KHR_LIGHTS].light])
}
return o
}))
}))
},
e
}()
}
