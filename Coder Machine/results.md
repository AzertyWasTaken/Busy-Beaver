# Register Machine Results

- [Spec](./spec.md)
- [Terminology](../Docs/terminology.md)

## Champions

| Domain | Runtime | Champion |
| - | - | - |
| BBC(1) | = 2 | `1_` |
| BBC(2) | = 3 | `1_2_` |
| BBC(3) | = 4 | `1_2_3_` |
| BBC(4) | = 5 | `1_2_3_4_` |
| BBC(5) | = 6 | `1_2_3_4_5_` |
| BBC(6) | = 8 | `3RR1_2_L_` |
| BBC(7) | = 10 | `4RR1_2_3_L_` |
| BBC(8) | = 13 | `3RR1_2_L_4L_` |
| BBC(9) | = 16 | `4RR1R1_2_3_L_` |
| BBC(10) | = 20 | `5RR1R1_2_3_4_L_` |
| BBC(11) | = 25 | `4RR1R1_2_3_L_5L_` |
| BBC(12) | = 32 | `5RR1R1_2R2_3_4_L_` |
| BBC(13) | ≥ 43 | `1RR1_2L_L3L_2R4R_` |
| BBC(14) | ≥ 55 | `3RR1_2L_4L_5L2_1R0_` |
| BBC(15) | ≥ 86 | `1RR1L_R2_L3L_4RR_5L_` |
| BBC(16) | ≥ 690 | `1RR2_3L_L_4R0RRR_5L1_` |
| BBC(17) | ≥ 857 | `1RR2_3_L_4L_5R0RRR_6L1_` |
| BBC(18) | ≥ 1,024 | `1RR2_3_L_4_5L_6R0RRR_7L1_` |
| BBC(19) | ≥ 2,116 | `RR1_LL2R_3L_0R4RRR_5L_6L_` |
| BBC(20) | ≥ 14,820 | `1RR2_4L3_3L_5LL5L__6R0_2LL` |
| BBC(21) | ≥ 17,590 | `RR1_LL2_3R_4L_0R5RRR_6L3_7L_` |
| BBC(22) | ≥ 59,431 | `RR1_LL2R_3L_4R5RRR_0R_6L_7_8L_` |
| BBC(23) | ≥ 215,931 | `RR1_LL2R_3L_0R4RRR_5RR_6L2_7L_` |

## Holdouts

| Domain | Holdouts |
| - | - |
| BBC(11) | 2 |
| BBC(12) | 11 |
| BBC(13) | 65 |
| BBC(14) | 441 |

## Programs

- `1R_` Translated cycler
- `R1L_` Cycler
- `1R2__0` `1R2__R` 2-period translated cycler
- `R1_2L_` 2-period cycler
- `2RR1_L_-L3L_R0` Bouncer
- `2RR1_L_3L_4R0_-L` Double sided bouncer
- `2RR1_L_-L3L_R0R` Binary counter

## See Also

N/A
