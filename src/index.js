export default function (obj) {
	var k, cls='';
	for (k in obj) {
		if (k && obj[k]) {
			cls && (cls += ' ');
			cls += k;
		}
	}
	return cls;
}
