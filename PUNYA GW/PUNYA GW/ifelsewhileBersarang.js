var s = '';
for (var i = 0; i < 9; i++) {
    for (var a = i; a < 9; a++) {
        s += '  ';
    }
    for (var r = 0; r <= i; r++) {
        s += '* ';
    }
    for (var j = 0; j < i; j++) {
        s += '* ';
    }
    s += '\n';}

for (var i = 0; i <= 9; i++) {
    for (var a = 0; a < i; a++) {
        s += '  ';
    }
    for (var r = i; r < 10; r++) {
        s += '* ';
    }
    for (var j = i; j < 9; j++) {
        s += '* ';
    }
    s += '\n';}
console.log(s);