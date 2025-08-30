let res = document.getElementById("result");

function appendval(value) {
  res.value += value;
}

function clearall() {
  res.value = "";
}

function remlast() {
  res.value = res.value.slice(0, -1);
}

function sqr() {
  res.value = Math.pow(res.value, 2);
}

function total() {
  try {
    res.value = eval(res.value); 
  } catch {
    res.value = "Error";
  }
}