var s = '';
var a = '';
    for ( var i = 0; i < 10; i++) {
        for ( var j = 0; j < i; j++) {
            s += '*';
        }
        s += '\n';
    }
    console.log(s);

    for ( var i = 0; i < 10; i++) {
        for ( var j = i; j < 10; j++) {
            a += '*';
        }
        a += '\n';
    }
    console.log(a);