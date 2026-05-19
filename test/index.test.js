// const index = require("../index.js");
// const { expect } = require("chai");
// const { describe, it } = require("mocha");
import { capitalizeText } from "../index.js";
import { createArray } from "../index.js";
import { expect, assert } from "chai";
import { describe, it } from "mocha";
import * as chai from "chai";
const should = chai.should();

// capitalize method
describe("Testing capitalizeText function", function () {
  it("should take a string and return string", function () {
    const result = capitalizeText("Ahmed");
    expect(result).to.be.a("string");
  });
  it("should take a string and return it after capitalize", function () {
    const result = capitalizeText("Ahmed");
    expect(result).to.equal("AHMED");
  });
  it("if the function takes number it will throw type error says parameter should be string", function () {
    expect(() => {
      capitalizeText(10);
    }).to.throw(TypeError, "parameter should be string");
  });
  it("if the input iti , the returned value will not equal to hello", function () {
    const result = capitalizeText("iti");
    expect(result).not.to.equal("hello");
  });
});

// create array
describe.only("Testing createArray function using expect", function () {
  it("test that the return value of type array", function () {
    const result = createArray(5);
    // expect(Array.isArray(result)).to.be.true;
    expect(result).to.be.an("array");
  });
  it("if we pass 3 it will return array of length 3 and test it's include 1", function () {
    const result = createArray(3);
    expect(result).length(3).include(1);
  });
  it("pending test case");
});

describe("testing createArray function using should", function () {
  it("test that the return value of type array", function () {
    const result = createArray(3);
    result.should.be.an("array");
  });
  it("if we pass 3 it will return array of length 3 and test it's include 1", function () {
    const result = createArray(3);
    result.should.have.lengthOf(3).include(1);
  });
  it("pending test case");
});

describe("Testing createArray with dynamic input using beforeEach", function () {
  let number = 1;
  beforeEach(function () {
    number++;
  });
  it("First test Case:", function () {
    const result = createArray(number);
    expect(result).to.have.lengthOf(2);
  });
});
