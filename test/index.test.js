const test = require("node:test");
const assert = require("node:assert/strict");
const { hello, Hello } = require("../src/index");

test("hello function returns the correct greeting", () => {
	const result = hello();
	assert.equal(result, "Hello, NPM package!", "Should return the correct greeting");
});

test("say function returns the correct greeting", () => {
	const obj = new Hello("World");
	const result = obj.say();
	assert.equal(result, "hello World", "Should return the correct greeting");
});
