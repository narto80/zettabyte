/**
 * Direction:
 * Remove key that have null or undefined value
 *
 * Expected Result:
 * [
 *   { session_name: 'first test', classes: [{ students: [{ student_name: 'budi' }] }] },
 *   { classes: [{ class_name: 'second class', students: [{ student_name: 'adi' }] }] },
 * ]
 */
const data = [
  { session_name: 'first test', classes: [{ class_name: undefined, students: [{ student_name: 'budi' }] }] },
  { session_name: null, classes: [{ class_name: 'second class', students: [{ student_name: 'adi' }] }] },
];

function result(data) {
  // Your Code Here

  let result = convert(data);
  return result;
}

function convert(data) {
  if (Array.isArray(data)) {
    return data.map(x => convert(x));
  } else if (data && typeof data === 'object') {
    let entries = Object.entries(data)
      .filter(([_, v]) => v !== null && v !== undefined)
      .map(([k, v]) => [k, convert(v)])

    return Object.fromEntries(entries);
  }

  return data;
}

console.log(result(data));
