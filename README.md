# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the Jest tests

```sh
npm run test:jest
```

The suite includes 17 behavior tests and two approval tests. The approval tests
compare the updated inventory and the 30-day simulation with committed snapshots.
The 30-day simulation snapshot serves as the golden master.

To verify all 19 tests in CI mode:

```sh
npm run test:jest -- --ci --runInBand
```

To run all tests in watch mode

```sh
npm run test:jest:watch
```

Mocha

```sh
npm run test:mocha
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

To run the same 30-day simulation used by Jest:
```sh
npx ts-node test/golden-master-text-test.ts 30
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the Python executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python


