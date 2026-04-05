const a = async function () {
  try {
    const res = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886`,
    );
    const data = await res.json();
    console.log(data);
  } catch (err) {
    alert(err);
  }
};
a();
