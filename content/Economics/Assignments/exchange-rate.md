# Exchange Rate

## Recorded currency project

The original project plots EURUSD, CNYUSD, AUDUSD, and GBPUSD in 2023. All **256 recorded observations** are preserved below, together with the [original Vega-Lite plotting specification](assets/exchange-rate-vega.md).

The pair labels and the original description indicate **U.S. dollars per one unit of the foreign currency**. For example, the recorded EURUSD value of 1.0776 means 1 euro is represented as 1.0776 U.S. dollars. An increase on that convention represents appreciation of the foreign currency against the dollar.

![[assets/exchange-rates.svg|Four charts of the original recorded exchange-rate data]]

> [!note] Data provenance and dates
> The original file records ISO-formatted dates but gives no data source, collection method, or market fixing. Some dates are on weekends, and the irregular early-year entries could reflect date-parsing issues. There is not enough evidence to infer the intended alternative dates. Every date and rate is therefore preserved **verbatim**, not silently repaired or presented as independently verified historical market data.
>
> Each chart has its own vertical scale so that movement within a currency pair is readable. The height of lines across panels is not a comparison of percentage returns. Lines connect recorded observations and do not supply values on unrecorded days.

## Complete recorded dataset

| Recorded date | EURUSD | CNYUSD | AUDUSD | GBPUSD |
| --- | ---: | ---: | ---: | ---: |
| 2023-01-09 | 1.0776 | 0.1377 | 0.6453 | 1.2591 |
| 2023-01-11 | 1.057 | 0.1367 | 0.6393 | 1.215 |
| 2023-02-10 | 1.0477 | 0.137 | 0.6362 | 1.2086 |
| 2023-02-11 | 1.0621 | 0.1367 | 0.6433 | 1.2203 |
| 2023-03-10 | 1.0466 | 0.1389 | 0.6302 | 1.2077 |
| 2023-03-11 | 1.0732 | 0.137 | 0.6513 | 1.2381 |
| 2023-04-09 | 1.0796 | 0.1375 | 0.6462 | 1.2628 |
| 2023-04-10 | 1.0505 | 0.1389 | 0.6326 | 1.2135 |
| 2023-05-09 | 1.0721 | 0.1369 | 0.638 | 1.2565 |
| 2023-05-10 | 1.0551 | 0.1389 | 0.6372 | 1.2193 |
| 2023-06-09 | 1.0725 | 0.1367 | 0.6382 | 1.2507 |
| 2023-06-10 | 1.059 | 0.139 | 0.6386 | 1.2239 |
| 2023-06-11 | 1.0719 | 0.1376 | 0.6491 | 1.2342 |
| 2023-07-09 | 1.0696 | 0.1365 | 0.6375 | 1.2471 |
| 2023-08-09 | 1.0702 | 0.1362 | 0.6379 | 1.2467 |
| 2023-08-14 | 1.0906 | 0.1378 | 0.6487 | 1.2687 |
| 2023-08-15 | 1.0906 | 0.1373 | 0.6454 | 1.2706 |
| 2023-08-16 | 1.0879 | 0.137 | 0.6423 | 1.2732 |
| 2023-08-17 | 1.0873 | 0.1373 | 0.6405 | 1.2746 |
| 2023-08-18 | 1.0873 | 0.1373 | 0.6404 | 1.2735 |
| 2023-08-21 | 1.0896 | 0.1381 | 0.6414 | 1.2756 |
| 2023-08-22 | 1.0845 | 0.1371 | 0.6422 | 1.2732 |
| 2023-08-23 | 1.0863 | 0.1374 | 0.648 | 1.2724 |
| 2023-08-24 | 1.0811 | 0.1374 | 0.6417 | 1.2601 |
| 2023-08-25 | 1.0796 | 0.1372 | 0.6403 | 1.2579 |
| 2023-08-28 | 1.0821 | 0.1372 | 0.6431 | 1.2602 |
| 2023-08-29 | 1.0881 | 0.1373 | 0.648 | 1.2643 |
| 2023-08-30 | 1.0924 | 0.1373 | 0.6476 | 1.2721 |
| 2023-08-31 | 1.0843 | 0.1378 | 0.6483 | 1.2673 |
| 2023-09-08 | 1.0974 | 0.1387 | 0.6529 | 1.2717 |
| 2023-09-10 | 1.0569 | 0.1371 | 0.6412 | 1.2239 |
| 2023-09-13 | 1.0732 | 0.1375 | 0.6424 | 1.2489 |
| 2023-09-14 | 1.0642 | 0.1374 | 0.6441 | 1.2408 |
| 2023-09-15 | 1.0659 | 0.1375 | 0.6435 | 1.2383 |
| 2023-09-18 | 1.0692 | 0.1371 | 0.6438 | 1.2385 |
| 2023-09-19 | 1.068 | 0.137 | 0.6454 | 1.2393 |
| 2023-09-20 | 1.0661 | 0.1372 | 0.6448 | 1.2344 |
| 2023-09-21 | 1.0662 | 0.1368 | 0.6414 | 1.2296 |
| 2023-09-22 | 1.0646 | 0.137 | 0.6444 | 1.2241 |
| 2023-09-25 | 1.0593 | 0.1368 | 0.6425 | 1.221 |
| 2023-09-26 | 1.0573 | 0.1368 | 0.6397 | 1.2159 |
| 2023-09-27 | 1.0505 | 0.1368 | 0.6352 | 1.2135 |
| 2023-09-28 | 1.0568 | 0.137 | 0.6426 | 1.2205 |
| 2023-09-29 | 1.0573 | 0.1371 | 0.6433 | 1.2199 |
| 2023-10-08 | 1.0982 | 0.1386 | 0.6516 | 1.2675 |
| 2023-10-10 | 1.0608 | 0.1371 | 0.6431 | 1.2287 |
| 2023-10-13 | 1.0511 | 0.1369 | 0.6297 | 1.2145 |
| 2023-10-16 | 1.0561 | 0.1368 | 0.6342 | 1.2217 |
| 2023-10-17 | 1.0576 | 0.1367 | 0.6365 | 1.2184 |
| 2023-10-18 | 1.0538 | 0.1367 | 0.6338 | 1.214 |
| 2023-10-19 | 1.0584 | 0.1367 | 0.6329 | 1.2144 |
| 2023-10-20 | 1.0595 | 0.1367 | 0.6315 | 1.2165 |
| 2023-10-23 | 1.067 | 0.1367 | 0.6337 | 1.2247 |
| 2023-10-24 | 1.0591 | 0.1368 | 0.6354 | 1.2159 |
| 2023-10-25 | 1.0567 | 0.1367 | 0.6307 | 1.2113 |
| 2023-10-26 | 1.0563 | 0.1367 | 0.6323 | 1.2129 |
| 2023-10-27 | 1.0563 | 0.1367 | 0.6333 | 1.212 |
| 2023-10-30 | 1.0616 | 0.1367 | 0.6375 | 1.2169 |
| 2023-10-31 | 1.0577 | 0.1367 | 0.6338 | 1.2153 |
| 2023-11-08 | 1.0947 | 0.1382 | 0.6497 | 1.2696 |
| 2023-11-09 | 1.075 | 0.1372 | 0.6433 | 1.2508 |
| 2023-11-10 | 1.0618 | 0.137 | 0.6414 | 1.2314 |
| 2023-12-09 | 1.0756 | 0.1371 | 0.6425 | 1.2494 |
| 2023-12-10 | 1.0531 | 0.1369 | 0.6315 | 1.2174 |

Related: [[../Notes/chapter-15|Foreign exchange and the global economy]].
