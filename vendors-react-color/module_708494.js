/**
 * Module: module_708494
 * Original ID: 708494
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defaultValidateMessages = void 0;
var n = "'${
    name
}' is not a valid ${
type
}";
t.defaultValidateMessages = {

    default: "Validation error on field '${
        name
    }'",
required: "'${
    name
}' is required",
enum: "'${
    name
}' must be one of [${
    enum
}]",
whitespace: "'${
    name
}' cannot be empty",
date: {

    format: "'${
        name
    }' is invalid for format date",
parse: "'${
    name
}' could not be parsed as date",
invalid: "'${
    name
}' is invalid date"
},
types: {

    string: n,
    method: n,
    array: n,
    object: n,
    number: n,
    date: n,
    boolean: n,
    integer: n,
    float: n,
    regexp: n,
    email: n,
    url: n,
    hex: n
},
string: {

    len: "'${
        name
    }' must be exactly ${
    len
} characters",
min: "'${
    name
}' must be at least ${
min
} characters",
max: "'${
    name
}' cannot be longer than ${
max
} characters",
range: "'${
    name
}' must be between ${
min
} and ${
max
} characters"
},
number: {

    len: "'${
        name
    }' must equal ${
    len
}",
min: "'${
    name
}' cannot be less than ${
min
}",
max: "'${
    name
}' cannot be greater than ${
max
}",
range: "'${
    name
}' must be between ${
min
} and ${
max
}"
},
array: {

    len: "'${
        name
    }' must be exactly ${
    len
} in length",
min: "'${
    name
}' cannot be less than ${
min
} in length",
max: "'${
    name
}' cannot be greater than ${
max
} in length",
range: "'${
    name
}' must be between ${
min
} and ${
max
} in length"
},
pattern: {

    mismatch: "'${
        name
    }' does not match pattern ${
    pattern
}"
}
}
}
