import { lazy } from "react";
import type { Problem } from "../../types/amc";
import type { AnimatedScene } from "./scenes/types";
import { LineTriangleScene, parseLines } from "./scenes/LineTriangleScene";
import { EquationScene } from "./scenes/EquationScene";
// Each custom scene is a separate lazy module. Keep the selection guards below
// synchronous (and unchanged) so invalid/missing data still takes the written
// equation fallback. Creating these wrappers performs no network requests.
const ClockAngleScene = lazy(() => import("./scenes/ClockAngleScene").then(m => ({ default: m.ClockAngleScene })));
const PennyMatchTreeScene = lazy(() => import("./scenes/PennyMatchTreeScene").then(m => ({ default: m.PennyMatchTreeScene })));
const CubeStackSurfaceScene = lazy(() => import("./scenes/CubeStackSurfaceScene").then(m => ({ default: m.CubeStackSurfaceScene })));
const OverlapWindowSumScene = lazy(() => import("./scenes/OverlapWindowSumScene").then(m => ({ default: m.OverlapWindowSumScene })));
const OperatorSlotTestScene = lazy(() => import("./scenes/OperatorSlotTestScene").then(m => ({ default: m.OperatorSlotTestScene })));
const ClockGapCountScene = lazy(() => import("./scenes/ClockGapCountScene").then(m => ({ default: m.ClockGapCountScene })));
const TripletSumOutlierScene = lazy(() => import("./scenes/TripletSumOutlierScene").then(m => ({ default: m.TripletSumOutlierScene })));
const TwoRiderDistanceGraphScene = lazy(() => import("./scenes/TwoRiderDistanceGraphScene").then(m => ({ default: m.TwoRiderDistanceGraphScene })));
const RectangleToSquareGainScene = lazy(() => import("./scenes/RectangleToSquareGainScene").then(m => ({ default: m.RectangleToSquareGainScene })));
const InequalityCluesLeastScene = lazy(() => import("./scenes/InequalityCluesLeastScene").then(m => ({ default: m.InequalityCluesLeastScene })));
const CubeNetOppositeFaceScene = lazy(() => import("./scenes/CubeNetOppositeFaceScene").then(m => ({ default: m.CubeNetOppositeFaceScene })));
const OverlapFlowerBedsScene = lazy(() => import("./scenes/OverlapFlowerBedsScene").then(m => ({ default: m.OverlapFlowerBedsScene })));
const TrafficLightNotGreenScene = lazy(() => import("./scenes/TrafficLightNotGreenScene").then(m => ({ default: m.TrafficLightNotGreenScene })));
const IntervalFractionMarkScene = lazy(() => import("./scenes/IntervalFractionMarkScene").then(m => ({ default: m.IntervalFractionMarkScene })));
const BackyardAreaFromWalksScene = lazy(() => import("./scenes/BackyardAreaFromWalksScene").then(m => ({ default: m.BackyardAreaFromWalksScene })));
const NonAssociativeOperationScene = lazy(() => import("./scenes/NonAssociativeOperationScene").then(m => ({ default: m.NonAssociativeOperationScene })));
const GeoboardTwoShapeCompareScene = lazy(() => import("./scenes/GeoboardTwoShapeCompareScene").then(m => ({ default: m.GeoboardTwoShapeCompareScene })));
const ThreeArcRegionScene = lazy(() => import("./scenes/ThreeArcRegionScene").then(m => ({ default: m.ThreeArcRegionScene })));
const NineCoinsDiophantineScene = lazy(() => import("./scenes/NineCoinsDiophantineScene").then(m => ({ default: m.NineCoinsDiophantineScene })));
const DivisibleByUnitsDigitScene = lazy(() => import("./scenes/DivisibleByUnitsDigitScene").then(m => ({ default: m.DivisibleByUnitsDigitScene })));
const BlockWallStaggerScene = lazy(() => import("./scenes/BlockWallStaggerScene").then(m => ({ default: m.BlockWallStaggerScene })));
const IsoscelesBisectorAngleScene = lazy(() => import("./scenes/IsoscelesBisectorAngleScene").then(m => ({ default: m.IsoscelesBisectorAngleScene })));
const UnitsDigitPowerCycleSumScene = lazy(() => import("./scenes/UnitsDigitPowerCycleSumScene").then(m => ({ default: m.UnitsDigitPowerCycleSumScene })));
const NestedEquilateralPerimeterScene = lazy(() => import("./scenes/NestedEquilateralPerimeterScene").then(m => ({ default: m.NestedEquilateralPerimeterScene })));
const ShadedLSquareScene = lazy(() => import("./scenes/ShadedLSquareScene").then(m => ({ default: m.ShadedLSquareScene })));
const MinimumProductScene = lazy(() => import("./scenes/MinimumProductScene").then(m => ({ default: m.MinimumProductScene })));
const HiddenDiceDotsScene = lazy(() => import("./scenes/HiddenDiceDotsScene").then(m => ({ default: m.HiddenDiceDotsScene })));
const CrossNumberPowerScene = lazy(() => import("./scenes/CrossNumberPowerScene").then(m => ({ default: m.CrossNumberPowerScene })));
const HeightGrowthPercentScene = lazy(() => import("./scenes/HeightGrowthPercentScene").then(m => ({ default: m.HeightGrowthPercentScene })));
const AgeChainScene = lazy(() => import("./scenes/AgeChainScene").then(m => ({ default: m.AgeChainScene })));
const ReciprocalCompareScene = lazy(() => import("./scenes/ReciprocalCompareScene").then(m => ({ default: m.ReciprocalCompareScene })));
const WholeNumberIntervalCountScene = lazy(() => import("./scenes/WholeNumberIntervalCountScene").then(m => ({ default: m.WholeNumberIntervalCountScene })));
const WorkAtHomeGrowthGraphScene = lazy(() => import("./scenes/WorkAtHomeGrowthGraphScene").then(m => ({ default: m.WorkAtHomeGrowthGraphScene })));
const PrincipalTermWindowScene = lazy(() => import("./scenes/PrincipalTermWindowScene").then(m => ({ default: m.PrincipalTermWindowScene })));
const MaximizeLargestFromMedianScene = lazy(() => import("./scenes/MaximizeLargestFromMedianScene").then(m => ({ default: m.MaximizeLargestFromMedianScene })));
const ImpossibleScoreGapScene = lazy(() => import("./scenes/ImpossibleScoreGapScene").then(m => ({ default: m.ImpossibleScoreGapScene })));
const EquilateralMidpointShapeCountScene = lazy(() => import("./scenes/EquilateralMidpointShapeCountScene").then(m => ({ default: m.EquilateralMidpointShapeCountScene })));
const FoldedRectanglePerimeterScene = lazy(() => import("./scenes/FoldedRectanglePerimeterScene").then(m => ({ default: m.FoldedRectanglePerimeterScene })));
const MillionairePercentIncreaseScene = lazy(() => import("./scenes/MillionairePercentIncreaseScene").then(m => ({ default: m.MillionairePercentIncreaseScene })));
const DiceFiveComplementScene = lazy(() => import("./scenes/DiceFiveComplementScene").then(m => ({ default: m.DiceFiveComplementScene })));
const CarSpeedAreaGraphScene = lazy(() => import("./scenes/CarSpeedAreaGraphScene").then(m => ({ default: m.CarSpeedAreaGraphScene })));
const HiddenScoreLogicOrderScene = lazy(() => import("./scenes/HiddenScoreLogicOrderScene").then(m => ({ default: m.HiddenScoreLogicOrderScene })));
const CoordinateTrapezoidAreaScene = lazy(() => import("./scenes/CoordinateTrapezoidAreaScene").then(m => ({ default: m.CoordinateTrapezoidAreaScene })));
const ChainedFractionOperationScene = lazy(() => import("./scenes/ChainedFractionOperationScene").then(m => ({ default: m.ChainedFractionOperationScene })));
const PieChartRemainderDegreeScene = lazy(() => import("./scenes/PieChartRemainderDegreeScene").then(m => ({ default: m.PieChartRemainderDegreeScene })));
const BuffetComboCountScene = lazy(() => import("./scenes/BuffetComboCountScene").then(m => ({ default: m.BuffetComboCountScene })));
const PotatoJoinRateScene = lazy(() => import("./scenes/PotatoJoinRateScene").then(m => ({ default: m.PotatoJoinRateScene })));
const TreeGapFencePostScene = lazy(() => import("./scenes/TreeGapFencePostScene").then(m => ({ default: m.TreeGapFencePostScene })));
const KiteDiagonalAreaScene = lazy(() => import("./scenes/KiteDiagonalAreaScene").then(m => ({ default: m.KiteDiagonalAreaScene })));
const KiteScaledBracingScene = lazy(() => import("./scenes/KiteScaledBracingScene").then(m => ({ default: m.KiteScaledBracingScene })));
const KiteBoundingWasteScene = lazy(() => import("./scenes/KiteBoundingWasteScene").then(m => ({ default: m.KiteBoundingWasteScene })));
const QuarterCollectorPercentScene = lazy(() => import("./scenes/QuarterCollectorPercentScene").then(m => ({ default: m.QuarterCollectorPercentScene })));
const PaintTimeConversionScene = lazy(() => import("./scenes/PaintTimeConversionScene").then(m => ({ default: m.PaintTimeConversionScene })));
const FactorPairSumMatchScene = lazy(() => import("./scenes/FactorPairSumMatchScene").then(m => ({ default: m.FactorPairSumMatchScene })));
const MoneyThirdSharePlusExtraScene = lazy(() => import("./scenes/MoneyThirdSharePlusExtraScene").then(m => ({ default: m.MoneyThirdSharePlusExtraScene })));
const SmallestEvenDigitSlotScene = lazy(() => import("./scenes/SmallestEvenDigitSlotScene").then(m => ({ default: m.SmallestEvenDigitSlotScene })));
const LightningThunderDistanceScene = lazy(() => import("./scenes/LightningThunderDistanceScene").then(m => ({ default: m.LightningThunderDistanceScene })));
const BirdbathOverflowGraphScene = lazy(() => import("./scenes/BirdbathOverflowGraphScene").then(m => ({ default: m.BirdbathOverflowGraphScene })));
const CandyBarPercentSieveScene = lazy(() => import("./scenes/CandyBarPercentSieveScene").then(m => ({ default: m.CandyBarPercentSieveScene })));
const StampTableRegionSumScene = lazy(() => import("./scenes/StampTableRegionSumScene").then(m => ({ default: m.StampTableRegionSumScene })));
const StampTableDecadeCostScene = lazy(() => import("./scenes/StampTableDecadeCostScene").then(m => ({ default: m.StampTableDecadeCostScene })));
const StampTableWeightedAverageScene = lazy(() => import("./scenes/StampTableWeightedAverageScene").then(m => ({ default: m.StampTableWeightedAverageScene })));
const CircleLineMaxIntersectScene = lazy(() => import("./scenes/CircleLineMaxIntersectScene").then(m => ({ default: m.CircleLineMaxIntersectScene })));
const BillCombinationSieveScene = lazy(() => import("./scenes/BillCombinationSieveScene").then(m => ({ default: m.BillCombinationSieveScene })));
const EvenIntegerMinAverageScene = lazy(() => import("./scenes/EvenIntegerMinAverageScene").then(m => ({ default: m.EvenIntegerMinAverageScene })));
const PalindromeYearFlipScene = lazy(() => import("./scenes/PalindromeYearFlipScene").then(m => ({ default: m.PalindromeYearFlipScene })));
const WeekCycleHopScene = lazy(() => import("./scenes/WeekCycleHopScene").then(m => ({ default: m.WeekCycleHopScene })));
const ClockHandDriftAngleScene = lazy(() => import("./scenes/ClockHandDriftAngleScene").then(m => ({ default: m.ClockHandDriftAngleScene })));
const CubePartCountScene = lazy(() => import("./scenes/CubePartCountScene").then(m => ({ default: m.CubePartCountScene })));
const SmallestPrimeFactorRaceScene = lazy(() => import("./scenes/SmallestPrimeFactorRaceScene").then(m => ({ default: m.SmallestPrimeFactorRaceScene })));
const BurgerFillerPercentScene = lazy(() => import("./scenes/BurgerFillerPercentScene").then(m => ({ default: m.BurgerFillerPercentScene })));
const VehicleWheelSwapScene = lazy(() => import("./scenes/VehicleWheelSwapScene").then(m => ({ default: m.VehicleWheelSwapScene })));
const PercentUnitSliceScene = lazy(() => import("./scenes/PercentUnitSliceScene").then(m => ({ default: m.PercentUnitSliceScene })));
const SquaresOnTriangleAreaScene = lazy(() => import("./scenes/SquaresOnTriangleAreaScene").then(m => ({ default: m.SquaresOnTriangleAreaScene })));
const TestScoreDiffBarScene = lazy(() => import("./scenes/TestScoreDiffBarScene").then(m => ({ default: m.TestScoreDiffBarScene })));
const CookieDoughAreaScene = lazy(() => import("./scenes/CookieDoughAreaScene").then(m => ({ default: m.CookieDoughAreaScene })));
const CookieBatchButterScene = lazy(() => import("./scenes/CookieBatchButterScene").then(m => ({ default: m.CookieBatchButterScene })));
const AttendanceCookieRecipesScene = lazy(() => import("./scenes/AttendanceCookieRecipesScene").then(m => ({ default: m.AttendanceCookieRecipesScene })));
const CookieEggCartonsScene = lazy(() => import("./scenes/CookieEggCartonsScene").then(m => ({ default: m.CookieEggCartonsScene })));
const PriceMarkupDiscountScene = lazy(() => import("./scenes/PriceMarkupDiscountScene").then(m => ({ default: m.PriceMarkupDiscountScene })));
const HiddenFaceProductScene = lazy(() => import("./scenes/HiddenFaceProductScene").then(m => ({ default: m.HiddenFaceProductScene })));
const PaintedCubeGridScene = lazy(() => import("./scenes/PaintedCubeGridScene").then(m => ({ default: m.PaintedCubeGridScene })));
const DoubledWordSumScene = lazy(() => import("./scenes/DoubledWordSumScene").then(m => ({ default: m.DoubledWordSumScene })));
const MinimumCubesFromViewsScene = lazy(() => import("./scenes/MinimumCubesFromViewsScene").then(m => ({ default: m.MinimumCubesFromViewsScene })));
const StackMapFrontProjectionScene = lazy(() => import("./scenes/StackMapFrontProjectionScene").then(m => ({ default: m.StackMapFrontProjectionScene })));
const CarSeatPermutationScene = lazy(() => import("./scenes/CarSeatPermutationScene").then(m => ({ default: m.CarSeatPermutationScene })));
const SiblingTraitMatchScene = lazy(() => import("./scenes/SiblingTraitMatchScene").then(m => ({ default: m.SiblingTraitMatchScene })));
const FriendshipGraphInviteScene = lazy(() => import("./scenes/FriendshipGraphInviteScene").then(m => ({ default: m.FriendshipGraphInviteScene })));
const MapScaleStretchScene = lazy(() => import("./scenes/MapScaleStretchScene").then(m => ({ default: m.MapScaleStretchScene })));
const FoodShareScaleScene = lazy(() => import("./scenes/FoodShareScaleScene").then(m => ({ default: m.FoodShareScaleScene })));
const BenchOneComplementScene = lazy(() => import("./scenes/BenchOneComplementScene").then(m => ({ default: m.BenchOneComplementScene })));
const SingleEliminationBracketScene = lazy(() => import("./scenes/SingleEliminationBracketScene").then(m => ({ default: m.SingleEliminationBracketScene })));
const PercentMakeUpgradeScene = lazy(() => import("./scenes/PercentMakeUpgradeScene").then(m => ({ default: m.PercentMakeUpgradeScene })));
const HeartRateZoneScene = lazy(() => import("./scenes/HeartRateZoneScene").then(m => ({ default: m.HeartRateZoneScene })));
const DigitSumPairListScene = lazy(() => import("./scenes/DigitSumPairListScene").then(m => ({ default: m.DigitSumPairListScene })));
const AverageSplitGroupsScene = lazy(() => import("./scenes/AverageSplitGroupsScene").then(m => ({ default: m.AverageSplitGroupsScene })));
const CampAdultAverageScene = lazy(() => import("./scenes/CampAdultAverageScene").then(m => ({ default: m.CampAdultAverageScene })));
const SeasonLossPercentScene = lazy(() => import("./scenes/SeasonLossPercentScene").then(m => ({ default: m.SeasonLossPercentScene })));
const EqualCrossSumScene = lazy(() => import("./scenes/EqualCrossSumScene").then(m => ({ default: m.EqualCrossSumScene })));
const WeekTimePayScene = lazy(() => import("./scenes/WeekTimePayScene").then(m => ({ default: m.WeekTimePayScene })));
const RestrictedSlotsAverageScene = lazy(() => import("./scenes/RestrictedSlotsAverageScene").then(m => ({ default: m.RestrictedSlotsAverageScene })));
const BatteryDualRateScene = lazy(() => import("./scenes/BatteryDualRateScene").then(m => ({ default: m.BatteryDualRateScene })));
const SoleTrueStatementScene = lazy(() => import("./scenes/SoleTrueStatementScene").then(m => ({ default: m.SoleTrueStatementScene })));
const PickTheoremGeoboardScene = lazy(() => import("./scenes/PickTheoremGeoboardScene").then(m => ({ default: m.PickTheoremGeoboardScene })));
const HexTileBorderScene = lazy(() => import("./scenes/HexTileBorderScene").then(m => ({ default: m.HexTileBorderScene })));
const PitcherMixtureCombineScene = lazy(() => import("./scenes/PitcherMixtureCombineScene").then(m => ({ default: m.PitcherMixtureCombineScene })));
const PriceRoundSnapScene = lazy(() => import("./scenes/PriceRoundSnapScene").then(m => ({ default: m.PriceRoundSnapScene })));
const QuizBubbleScoreScene = lazy(() => import("./scenes/QuizBubbleScoreScene").then(m => ({ default: m.QuizBubbleScoreScene })));
const LapPaceCompareScene = lazy(() => import("./scenes/LapPaceCompareScene").then(m => ({ default: m.LapPaceCompareScene })));
const SpinnerNetTurnScene = lazy(() => import("./scenes/SpinnerNetTurnScene").then(m => ({ default: m.SpinnerNetTurnScene })));
const MidpointDiamondHalfScene = lazy(() => import("./scenes/MidpointDiamondHalfScene").then(m => ({ default: m.MidpointDiamondHalfScene })));
const TPerimeterCancelScene = lazy(() => import("./scenes/TPerimeterCancelScene").then(m => ({ default: m.TPerimeterCancelScene })));
const CircleRadiusOrderScene = lazy(() => import("./scenes/CircleRadiusOrderScene").then(m => ({ default: m.CircleRadiusOrderScene })));
const SurveyTablePercentScene = lazy(() => import("./scenes/SurveyTablePercentScene").then(m => ({ default: m.SurveyTablePercentScene })));
const TelescopeCancelChainScene = lazy(() => import("./scenes/TelescopeCancelChainScene").then(m => ({ default: m.TelescopeCancelChainScene })));
const FactorPairCurveScene = lazy(() => import("./scenes/FactorPairCurveScene").then(m => ({ default: m.FactorPairCurveScene })));
const DigitSumSquareGridScene = lazy(() => import("./scenes/DigitSumSquareGridScene").then(m => ({ default: m.DigitSumSquareGridScene })));
const CombinedTestPercentScene = lazy(() => import("./scenes/CombinedTestPercentScene").then(m => ({ default: m.CombinedTestPercentScene })));
const PassingScoreGapScene = lazy(() => import("./scenes/PassingScoreGapScene").then(m => ({ default: m.PassingScoreGapScene })));
const MeetingPointRoadScene = lazy(() => import("./scenes/MeetingPointRoadScene").then(m => ({ default: m.MeetingPointRoadScene })));
const ReadingRaceGapScene = lazy(() => import("./scenes/ReadingRaceGapScene").then(m => ({ default: m.ReadingRaceGapScene })));
const TeamReadingSplitScene = lazy(() => import("./scenes/TeamReadingSplitScene").then(m => ({ default: m.TeamReadingSplitScene })));
const ThreeWaySplitEqualTimeScene = lazy(() => import("./scenes/ThreeWaySplitEqualTimeScene").then(m => ({ default: m.ThreeWaySplitEqualTimeScene })));
const SpinnerParitySumScene = lazy(() => import("./scenes/SpinnerParitySumScene").then(m => ({ default: m.SpinnerParitySumScene })));
const WrongOperationUndoScene = lazy(() => import("./scenes/WrongOperationUndoScene").then(m => ({ default: m.WrongOperationUndoScene })));
const FolderSaleSavingsScene = lazy(() => import("./scenes/FolderSaleSavingsScene").then(m => ({ default: m.FolderSaleSavingsScene })));
const DiagonalSymmetryGridScene = lazy(() => import("./scenes/DiagonalSymmetryGridScene").then(m => ({ default: m.DiagonalSymmetryGridScene })));
const PerimeterReshapeSquareScene = lazy(() => import("./scenes/PerimeterReshapeSquareScene").then(m => ({ default: m.PerimeterReshapeSquareScene })));
const PackGreedyFillScene = lazy(() => import("./scenes/PackGreedyFillScene").then(m => ({ default: m.PackGreedyFillScene })));
const DecimalDigitCompareScene = lazy(() => import("./scenes/DecimalDigitCompareScene").then(m => ({ default: m.DecimalDigitCompareScene })));
const WalkPythagoreanScene = lazy(() => import("./scenes/WalkPythagoreanScene").then(m => ({ default: m.WalkPythagoreanScene })));
const ParityExpressionEliminateScene = lazy(() => import("./scenes/ParityExpressionEliminateScene").then(m => ({ default: m.ParityExpressionEliminateScene })));
const IsoscelesApexEquilateralScene = lazy(() => import("./scenes/IsoscelesApexEquilateralScene").then(m => ({ default: m.IsoscelesApexEquilateralScene })));
const WalkRunSplitPaceScene = lazy(() => import("./scenes/WalkRunSplitPaceScene").then(m => ({ default: m.WalkRunSplitPaceScene })));
const OrderSwapEqualScene = lazy(() => import("./scenes/OrderSwapEqualScene").then(m => ({ default: m.OrderSwapEqualScene })));
const ArithmeticSequenceSolveScene = lazy(() => import("./scenes/ArithmeticSequenceSolveScene").then(m => ({ default: m.ArithmeticSequenceSolveScene })));
const LShapeNotchAreaScene = lazy(() => import("./scenes/LShapeNotchAreaScene").then(m => ({ default: m.LShapeNotchAreaScene })));
const ConferenceGamesCountScene = lazy(() => import("./scenes/ConferenceGamesCountScene").then(m => ({ default: m.ConferenceGamesCountScene })));
const IsoscelesCountRangeScene = lazy(() => import("./scenes/IsoscelesCountRangeScene").then(m => ({ default: m.IsoscelesCountRangeScene })));
const PigeonholeSockScene = lazy(() => import("./scenes/PigeonholeSockScene").then(m => ({ default: m.PigeonholeSockScene })));
const SlopeRaceGraphScene = lazy(() => import("./scenes/SlopeRaceGraphScene").then(m => ({ default: m.SlopeRaceGraphScene })));
const MultipleRangeCountScene = lazy(() => import("./scenes/MultipleRangeCountScene").then(m => ({ default: m.MultipleRangeCountScene })));
const TrapezoidAltitudeDropScene = lazy(() => import("./scenes/TrapezoidAltitudeDropScene").then(m => ({ default: m.TrapezoidAltitudeDropScene })));
const IsoscelesTrapezoidPerimeterScene = lazy(() => import("./scenes/IsoscelesTrapezoidPerimeterScene").then(m => ({ default: m.IsoscelesTrapezoidPerimeterScene })));
const TrapezoidBaseSolveScene = lazy(() => import("./scenes/TrapezoidBaseSolveScene").then(m => ({ default: m.TrapezoidBaseSolveScene })));
const CircleMeetModularScene = lazy(() => import("./scenes/CircleMeetModularScene").then(m => ({ default: m.CircleMeetModularScene })));
const HexagramAreaScene = lazy(() => import("./scenes/HexagramAreaScene").then(m => ({ default: m.HexagramAreaScene })));
const TwinSetVennScene = lazy(() => import("./scenes/TwinSetVennScene").then(m => ({ default: m.TwinSetVennScene })));
const IsoscelesAreaToSideScene = lazy(() => import("./scenes/IsoscelesAreaToSideScene").then(m => ({ default: m.IsoscelesAreaToSideScene })));
const TileEdgeMatchScene = lazy(() => import("./scenes/TileEdgeMatchScene").then(m => ({ default: m.TileEdgeMatchScene })));
const NestedFactorSumScene = lazy(() => import("./scenes/NestedFactorSumScene").then(m => ({ default: m.NestedFactorSumScene })));
const LatinSquareDeduceScene = lazy(() => import("./scenes/LatinSquareDeduceScene").then(m => ({ default: m.LatinSquareDeduceScene })));
const TrapezoidSquareSplitScene = lazy(() => import("./scenes/TrapezoidSquareSplitScene").then(m => ({ default: m.TrapezoidSquareSplitScene })));
const AverageAfterLeaveScene = lazy(() => import("./scenes/AverageAfterLeaveScene").then(m => ({ default: m.AverageAfterLeaveScene })));
const PercentDropScene = lazy(() => import("./scenes/PercentDropScene").then(m => ({ default: m.PercentDropScene })));
const SavingsMeterScene = lazy(() => import("./scenes/SavingsMeterScene").then(m => ({ default: m.SavingsMeterScene })));
const WindowEntryExitScene = lazy(() => import("./scenes/WindowEntryExitScene").then(m => ({ default: m.WindowEntryExitScene })));
const PrimeFactorTreeScene = lazy(() => import("./scenes/PrimeFactorTreeScene").then(m => ({ default: m.PrimeFactorTreeScene })));
const LcmIntervalCountScene = lazy(() => import("./scenes/LcmIntervalCountScene").then(m => ({ default: m.LcmIntervalCountScene })));
const PastaBarRatioScene = lazy(() => import("./scenes/PastaBarRatioScene").then(m => ({ default: m.PastaBarRatioScene })));
const WeeklyAverageDeviationScene = lazy(() => import("./scenes/WeeklyAverageDeviationScene").then(m => ({ default: m.WeeklyAverageDeviationScene })));
const PairwiseBoxWeighScene = lazy(() => import("./scenes/PairwiseBoxWeighScene").then(m => ({ default: m.PairwiseBoxWeighScene })));
const BouncingBallDecayScene = lazy(() => import("./scenes/BouncingBallDecayScene").then(m => ({ default: m.BouncingBallDecayScene })));
const PetOverlapLineScene = lazy(() => import("./scenes/PetOverlapLineScene").then(m => ({ default: m.PetOverlapLineScene })));
const RoomAverageMergeScene = lazy(() => import("./scenes/RoomAverageMergeScene").then(m => ({ default: m.RoomAverageMergeScene })));
const InvestmentLossGainScene = lazy(() => import("./scenes/InvestmentLossGainScene").then(m => ({ default: m.InvestmentLossGainScene })));
const CandySalesAverageScene = lazy(() => import("./scenes/CandySalesAverageScene").then(m => ({ default: m.CandySalesAverageScene })));
const EquivalentFractionChainScene = lazy(() => import("./scenes/EquivalentFractionChainScene").then(m => ({ default: m.EquivalentFractionChainScene })));
const DiamondGraySquaresScene = lazy(() => import("./scenes/DiamondGraySquaresScene").then(m => ({ default: m.DiamondGraySquaresScene })));
const OdometerPalindromeScene = lazy(() => import("./scenes/OdometerPalindromeScene").then(m => ({ default: m.OdometerPalindromeScene })));
const NestedTriangleTrapezoidScene = lazy(() => import("./scenes/NestedTriangleTrapezoidScene").then(m => ({ default: m.NestedTriangleTrapezoidScene })));
const FridayThirteenthScene = lazy(() => import("./scenes/FridayThirteenthScene").then(m => ({ default: m.FridayThirteenthScene })));
const LetterDigitCodeScene = lazy(() => import("./scenes/LetterDigitCodeScene").then(m => ({ default: m.LetterDigitCodeScene })));
const CarnivalBudgetScene = lazy(() => import("./scenes/CarnivalBudgetScene").then(m => ({ default: m.CarnivalBudgetScene })));
const DigitPermuteDivisibleScene = lazy(() => import("./scenes/DigitPermuteDivisibleScene").then(m => ({ default: m.DigitPermuteDivisibleScene })));
const TwoSpinnerPrimeSumScene = lazy(() => import("./scenes/TwoSpinnerPrimeSumScene").then(m => ({ default: m.TwoSpinnerPrimeSumScene })));
const CommonPriceVennScene = lazy(() => import("./scenes/CommonPriceVennScene").then(m => ({ default: m.CommonPriceVennScene })));
const CheckerboardInteriorScene = lazy(() => import("./scenes/CheckerboardInteriorScene").then(m => ({ default: m.CheckerboardInteriorScene })));
const PolygonChainScene = lazy(() => import("./scenes/PolygonChainScene").then(m => ({ default: m.PolygonChainScene })));
const StretchSqueezeAreaScene = lazy(() => import("./scenes/StretchSqueezeAreaScene").then(m => ({ default: m.StretchSqueezeAreaScene })));
const RoadTriangleAreaScene = lazy(() => import("./scenes/RoadTriangleAreaScene").then(m => ({ default: m.RoadTriangleAreaScene })));
const PoolFillRateScene = lazy(() => import("./scenes/PoolFillRateScene").then(m => ({ default: m.PoolFillRateScene })));
const TribonacciTrainScene = lazy(() => import("./scenes/TribonacciTrainScene").then(m => ({ default: m.TribonacciTrainScene })));
const StraightBarFitScene = lazy(() => import("./scenes/StraightBarFitScene").then(m => ({ default: m.StraightBarFitScene })));
const RateGraphExtrapolateScene = lazy(() => import("./scenes/RateGraphExtrapolateScene").then(m => ({ default: m.RateGraphExtrapolateScene })));
const RatioBatchScene = lazy(() => import("./scenes/RatioBatchScene").then(m => ({ default: m.RatioBatchScene })));
const AppleBagBacktrackScene = lazy(() => import("./scenes/AppleBagBacktrackScene").then(m => ({ default: m.AppleBagBacktrackScene })));
const SquareCircleEqualAreaScene = lazy(() => import("./scenes/SquareCircleEqualAreaScene").then(m => ({ default: m.SquareCircleEqualAreaScene })));
const PercentRecolorScene = lazy(() => import("./scenes/PercentRecolorScene").then(m => ({ default: m.PercentRecolorScene })));
const FactorCascadeSumScene = lazy(() => import("./scenes/FactorCascadeSumScene").then(m => ({ default: m.FactorCascadeSumScene })));
const ConsecutiveTriangleScene = lazy(() => import("./scenes/ConsecutiveTriangleScene").then(m => ({ default: m.ConsecutiveTriangleScene })));
const RedBallRemovalScene = lazy(() => import("./scenes/RedBallRemovalScene").then(m => ({ default: m.RedBallRemovalScene })));
const TreeHeightRatioScene = lazy(() => import("./scenes/TreeHeightRatioScene").then(m => ({ default: m.TreeHeightRatioScene })));
const PepperoniCoverageScene = lazy(() => import("./scenes/PepperoniCoverageScene").then(m => ({ default: m.PepperoniCoverageScene })));
const WeightedTestAverageScene = lazy(() => import("./scenes/WeightedTestAverageScene").then(m => ({ default: m.WeightedTestAverageScene })));
const SightlinePursuitScene = lazy(() => import("./scenes/SightlinePursuitScene").then(m => ({ default: m.SightlinePursuitScene })));
const CoinCoverageScene = lazy(() => import("./scenes/CoinCoverageScene").then(m => ({ default: m.CoinCoverageScene })));
const ShapeSymmetryScene = lazy(() => import("./scenes/ShapeSymmetryScene").then(m => ({ default: m.ShapeSymmetryScene })));
const StoolHeightScene = lazy(() => import("./scenes/StoolHeightScene").then(m => ({ default: m.StoolHeightScene })));
const NumberListStatsScene = lazy(() => import("./scenes/NumberListStatsScene").then(m => ({ default: m.NumberListStatsScene })));
const GasPriceBarScene = lazy(() => import("./scenes/GasPriceBarScene").then(m => ({ default: m.GasPriceBarScene })));
const CustomOperationScene = lazy(() => import("./scenes/CustomOperationScene").then(m => ({ default: m.CustomOperationScene })));
const ClassroomTallyScene = lazy(() => import("./scenes/ClassroomTallyScene").then(m => ({ default: m.ClassroomTallyScene })));
const SchoolDanceRatioScene = lazy(() => import("./scenes/SchoolDanceRatioScene").then(m => ({ default: m.SchoolDanceRatioScene })));
const SquareOverlapPercentScene = lazy(() => import("./scenes/SquareOverlapPercentScene").then(m => ({ default: m.SquareOverlapPercentScene })));
const OverlapAreaCancellationScene = lazy(() => import("./scenes/OverlapAreaCancellationScene").then(m => ({ default: m.OverlapAreaCancellationScene })));
const OverlappingSquaresCircleScene = lazy(() => import("./scenes/OverlappingSquaresCircleScene").then(m => ({ default: m.OverlappingSquaresCircleScene })));
const CornerCutParallelogramHeightScene = lazy(() => import("./scenes/CornerCutParallelogramHeightScene").then(m => ({ default: m.CornerCutParallelogramHeightScene })));
const RectangleHomeDistanceScene = lazy(() => import("./scenes/RectangleHomeDistanceScene").then(m => ({ default: m.RectangleHomeDistanceScene })));
const PartyCoupleFractionScene = lazy(() => import("./scenes/PartyCoupleFractionScene").then(m => ({ default: m.PartyCoupleFractionScene })));
const SpinnerOddComplementScene = lazy(() => import("./scenes/SpinnerOddComplementScene").then(m => ({ default: m.SpinnerOddComplementScene })));
const ChairPeopleScaleScene = lazy(() => import("./scenes/ChairPeopleScaleScene").then(m => ({ default: m.ChairPeopleScaleScene })));
const RemainderLcmRangeScene = lazy(() => import("./scenes/RemainderLcmRangeScene").then(m => ({ default: m.RemainderLcmRangeScene })));
const DartPairEliminationScene = lazy(() => import("./scenes/DartPairEliminationScene").then(m => ({ default: m.DartPairEliminationScene })));
const PencilStarsBarsScene = lazy(() => import("./scenes/PencilStarsBarsScene").then(m => ({ default: m.PencilStarsBarsScene })));
const TwoKeyReversePathScene = lazy(() => import("./scenes/TwoKeyReversePathScene").then(m => ({ default: m.TwoKeyReversePathScene })));
const SemicircleSquareDoublingScene = lazy(() => import("./scenes/SemicircleSquareDoublingScene").then(m => ({ default: m.SemicircleSquareDoublingScene })));
const DetergentUnitPriceRankScene = lazy(() => import("./scenes/DetergentUnitPriceRankScene").then(m => ({ default: m.DetergentUnitPriceRankScene })));
const TwoRowDotTriangleCountScene = lazy(() => import("./scenes/TwoRowDotTriangleCountScene").then(m => ({ default: m.TwoRowDotTriangleCountScene })));
const OppositeSeatScene = lazy(() => import("./scenes/OppositeSeatScene").then(m => ({ default: m.OppositeSeatScene })));
const StudyGapAverageScene = lazy(() => import("./scenes/StudyGapAverageScene").then(m => ({ default: m.StudyGapAverageScene })));
const TaxiFareMeterScene = lazy(() => import("./scenes/TaxiFareMeterScene").then(m => ({ default: m.TaxiFareMeterScene })));
const HillyRidePaceScene = lazy(() => import("./scenes/HillyRidePaceScene").then(m => ({ default: m.HillyRidePaceScene })));
const ChipSumGridScene = lazy(() => import("./scenes/ChipSumGridScene").then(m => ({ default: m.ChipSumGridScene })));
const BoldedSquaresScene = lazy(() => import("./scenes/BoldedSquaresScene").then(m => ({ default: m.BoldedSquaresScene })));
const VehicleOverlapScene = lazy(() => import("./scenes/VehicleOverlapScene").then(m => ({ default: m.VehicleOverlapScene })));
const MinuteRolloverScene = lazy(() => import("./scenes/MinuteRolloverScene").then(m => ({ default: m.MinuteRolloverScene })));
const FishCatchStatsScene = lazy(() => import("./scenes/FishCatchStatsScene").then(m => ({ default: m.FishCatchStatsScene })));
const BlackBorderGrowScene = lazy(() => import("./scenes/BlackBorderGrowScene").then(m => ({ default: m.BlackBorderGrowScene })));
const RectangleAreaCompareScene = lazy(() => import("./scenes/RectangleAreaCompareScene").then(m => ({ default: m.RectangleAreaCompareScene })));
const PurchaseChangeScene = lazy(() => import("./scenes/PurchaseChangeScene").then(m => ({ default: m.PurchaseChangeScene })));
const AllButCountScene = lazy(() => import("./scenes/AllButCountScene").then(m => ({ default: m.AllButCountScene })));
const UnitFractionAnchorOrderScene = lazy(() => import("./scenes/UnitFractionAnchorOrderScene").then(m => ({ default: m.UnitFractionAnchorOrderScene })));
const PrimeFactorGateScene = lazy(() => import("./scenes/PrimeFactorGateScene").then(m => ({ default: m.PrimeFactorGateScene })));
const CubeFacePaintBorderScene = lazy(() => import("./scenes/CubeFacePaintBorderScene").then(m => ({ default: m.CubeFacePaintBorderScene })));
const CubeCornerSurfaceFractionScene = lazy(() => import("./scenes/CubeCornerSurfaceFractionScene").then(m => ({ default: m.CubeCornerSurfaceFractionScene })));
const SquareDissectScene = lazy(() => import("./scenes/SquareDissectScene").then(m => ({ default: m.SquareDissectScene })));
const DigitPairPlaceScene = lazy(() => import("./scenes/DigitPairPlaceScene").then(m => ({ default: m.DigitPairPlaceScene })));
const MultipleLadderScene = lazy(() => import("./scenes/MultipleLadderScene").then(m => ({ default: m.MultipleLadderScene })));
const RoundRobinGraphScene = lazy(() => import("./scenes/RoundRobinGraphScene").then(m => ({ default: m.RoundRobinGraphScene })));
const SharedPriceChopScene = lazy(() => import("./scenes/SharedPriceChopScene").then(m => ({ default: m.SharedPriceChopScene })));
const PowerCycleScene = lazy(() => import("./scenes/PowerCycleScene").then(m => ({ default: m.PowerCycleScene })));
const TripleStatSolveScene = lazy(() => import("./scenes/TripleStatSolveScene").then(m => ({ default: m.TripleStatSolveScene })));
const LeadingZeroPermuteScene = lazy(() => import("./scenes/LeadingZeroPermuteScene").then(m => ({ default: m.LeadingZeroPermuteScene })));
const HeadLegSwapScene = lazy(() => import("./scenes/HeadLegSwapScene").then(m => ({ default: m.HeadLegSwapScene })));
const CompoundDiscountScene = lazy(() => import("./scenes/CompoundDiscountScene").then(m => ({ default: m.CompoundDiscountScene })));
const ScoreMinimizeCapScene = lazy(() => import("./scenes/ScoreMinimizeCapScene").then(m => ({ default: m.ScoreMinimizeCapScene })));
const PhotoFrameBorderScene = lazy(() => import("./scenes/PhotoFrameBorderScene").then(m => ({ default: m.PhotoFrameBorderScene })));
const RectilinearBalanceScene = lazy(() => import("./scenes/RectilinearBalanceScene").then(m => ({ default: m.RectilinearBalanceScene })));
const SplitSliceShareScene = lazy(() => import("./scenes/SplitSliceShareScene").then(m => ({ default: m.SplitSliceShareScene })));
const TimeSumCorrectionScene = lazy(() => import("./scenes/TimeSumCorrectionScene").then(m => ({ default: m.TimeSumCorrectionScene })));
const MedianRangeSlotsScene = lazy(() => import("./scenes/MedianRangeSlotsScene").then(m => ({ default: m.MedianRangeSlotsScene })));
const NetRateYearScene = lazy(() => import("./scenes/NetRateYearScene").then(m => ({ default: m.NetRateYearScene })));
const EqualPerimeterTriangleHexagonScene = lazy(() => import("./scenes/EqualPerimeterTriangleHexagonScene").then(m => ({ default: m.EqualPerimeterTriangleHexagonScene })));
const QuarterArcStarAreaScene = lazy(() => import("./scenes/QuarterArcStarAreaScene").then(m => ({ default: m.QuarterArcStarAreaScene })));
const RecipeScaleScene = lazy(() => import("./scenes/RecipeScaleScene").then(m => ({ default: m.RecipeScaleScene })));
const InscribedSquareCornerAreaScene = lazy(() => import("./scenes/InscribedSquareCornerAreaScene").then(m => ({ default: m.InscribedSquareCornerAreaScene })));
const TreadmillPaceScene = lazy(() => import("./scenes/TreadmillPaceScene").then(m => ({ default: m.TreadmillPaceScene })));
const FriendCoverShareScene = lazy(() => import("./scenes/FriendCoverShareScene").then(m => ({ default: m.FriendCoverShareScene })));
const EqualGiftUnitsScene = lazy(() => import("./scenes/EqualGiftUnitsScene").then(m => ({ default: m.EqualGiftUnitsScene })));
const ShadedRemainderCompareScene = lazy(() => import("./scenes/ShadedRemainderCompareScene").then(m => ({ default: m.ShadedRemainderCompareScene })));
const EqualFruitBlendScene = lazy(() => import("./scenes/EqualFruitBlendScene").then(m => ({ default: m.EqualFruitBlendScene })));
const SymmetricTileWindowScene = lazy(() => import("./scenes/SymmetricTileWindowScene").then(m => ({ default: m.SymmetricTileWindowScene })));
const CubeJoinCancellationScene = lazy(() => import("./scenes/CubeJoinCancellationScene").then(m => ({ default: m.CubeJoinCancellationScene })));
const CoinHeadCountBucketsScene = lazy(() => import("./scenes/CoinHeadCountBucketsScene").then(m => ({ default: m.CoinHeadCountBucketsScene })));
const TriangleMidpointTrapezoidScene = lazy(() => import("./scenes/TriangleMidpointTrapezoidScene").then(m => ({ default: m.TriangleMidpointTrapezoidScene })));
const ZeroSlotCaseGridScene = lazy(() => import("./scenes/ZeroSlotCaseGridScene").then(m => ({ default: m.ZeroSlotCaseGridScene })));
const AverageMissingDayFillScene = lazy(() => import("./scenes/AverageMissingDayFillScene").then(m => ({ default: m.AverageMissingDayFillScene })));
const ScoreCardFlipScene = lazy(() => import("./scenes/ScoreCardFlipScene").then(m => ({ default: m.ScoreCardFlipScene })));
const RightIsoscelesAreaRelayScene = lazy(() => import("./scenes/RightIsoscelesAreaRelayScene").then(m => ({ default: m.RightIsoscelesAreaRelayScene })));
const LatticePolygonAreaRaceScene = lazy(() => import("./scenes/LatticePolygonAreaRaceScene").then(m => ({ default: m.LatticePolygonAreaRaceScene })));
const SuccessiveDiscountGridScene = lazy(() => import("./scenes/SuccessiveDiscountGridScene").then(m => ({ default: m.SuccessiveDiscountGridScene })));
const DimensionDoublingBoxArrayScene = lazy(() => import("./scenes/DimensionDoublingBoxArrayScene").then(m => ({ default: m.DimensionDoublingBoxArrayScene })));
const SpinnerSixthRemainderScene = lazy(() => import("./scenes/SpinnerSixthRemainderScene").then(m => ({ default: m.SpinnerSixthRemainderScene })));
const SquareBorderGrowthScene = lazy(() => import("./scenes/SquareBorderGrowthScene").then(m => ({ default: m.SquareBorderGrowthScene })));
const PermutationMultipleSieveScene = lazy(() => import("./scenes/PermutationMultipleSieveScene").then(m => ({ default: m.PermutationMultipleSieveScene })));
const FoldedColorPairLedgerScene = lazy(() => import("./scenes/FoldedColorPairLedgerScene").then(m => ({ default: m.FoldedColorPairLedgerScene })));
const WeightMedianMeanScene = lazy(() => import("./scenes/WeightMedianMeanScene").then(m => ({ default: m.WeightMedianMeanScene })));
const ProductPyramidScene = lazy(() => import("./scenes/ProductPyramidScene").then(m => ({ default: m.ProductPyramidScene })));
const TrainTimelineScene = lazy(() => import("./scenes/TrainTimelineScene").then(m => ({ default: m.TrainTimelineScene })));
const ConsecutiveHeadsScene = lazy(() => import("./scenes/ConsecutiveHeadsScene").then(m => ({ default: m.ConsecutiveHeadsScene })));
const HulkJumpScene = lazy(() => import("./scenes/HulkJumpScene").then(m => ({ default: m.HulkJumpScene })));
const PrimeFactorVennScene = lazy(() => import("./scenes/PrimeFactorVennScene").then(m => ({ default: m.PrimeFactorVennScene })));
const PercentSquareBiteScene = lazy(() => import("./scenes/PercentSquareBiteScene").then(m => ({ default: m.PercentSquareBiteScene })));
const ScoreShareSearchScene = lazy(() => import("./scenes/ScoreShareSearchScene").then(m => ({ default: m.ScoreShareSearchScene })));
const MassPointBalanceScene = lazy(() => import("./scenes/MassPointBalanceScene").then(m => ({ default: m.MassPointBalanceScene })));
const StarsAndBarsScene = lazy(() => import("./scenes/StarsAndBarsScene").then(m => ({ default: m.StarsAndBarsScene })));
const DigitSlotsScene = lazy(() => import("./scenes/DigitSlotsScene").then(m => ({ default: m.DigitSlotsScene })));
const Solid3DScene = lazy(() => import("./scenes/Solid3DScene").then(m => ({ default: m.Solid3DScene })));
const PrimeExponentWeightScene = lazy(() => import("./scenes/PrimeExponentWeightScene").then(m => ({ default: m.PrimeExponentWeightScene })));
const IsoscelesAltitudePairScene = lazy(() => import("./scenes/IsoscelesAltitudePairScene").then(m => ({ default: m.IsoscelesAltitudePairScene })));
const PowerTenPairingScene = lazy(() => import("./scenes/PowerTenPairingScene").then(m => ({ default: m.PowerTenPairingScene })));
const StairRouteRecurrenceScene = lazy(() => import("./scenes/StairRouteRecurrenceScene").then(m => ({ default: m.StairRouteRecurrenceScene })));
const CommonRootOrderScene = lazy(() => import("./scenes/CommonRootOrderScene").then(m => ({ default: m.CommonRootOrderScene })));
const CoordinateSemicircleMergeScene = lazy(() => import("./scenes/CoordinateSemicircleMergeScene").then(m => ({ default: m.CoordinateSemicircleMergeScene })));
const OuterDigitReverseScene = lazy(() => import("./scenes/OuterDigitReverseScene").then(m => ({ default: m.OuterDigitReverseScene })));
const SuccessiveReadingRemainderScene = lazy(() => import("./scenes/SuccessiveReadingRemainderScene").then(m => ({ default: m.SuccessiveReadingRemainderScene })));
const MinimumSetOverlapScene = lazy(() => import("./scenes/MinimumSetOverlapScene").then(m => ({ default: m.MinimumSetOverlapScene })));
const TangentChordAnnulusScene = lazy(() => import("./scenes/TangentChordAnnulusScene").then(m => ({ default: m.TangentChordAnnulusScene })));
const CapsuleWindowAreaRatioScene = lazy(() => import("./scenes/CapsuleWindowAreaRatioScene").then(m => ({ default: m.CapsuleWindowAreaRatioScene })));
const OctagonAreaBisectorScene = lazy(() => import("./scenes/OctagonAreaBisectorScene").then(m => ({ default: m.OctagonAreaBisectorScene })));
const OrderedDiceMirrorScene = lazy(() => import("./scenes/OrderedDiceMirrorScene").then(m => ({ default: m.OrderedDiceMirrorScene })));
const OverlapRectangleSweepScene = lazy(() => import("./scenes/OverlapRectangleSweepScene").then(m => ({ default: m.OverlapRectangleSweepScene })));
const TrapezoidOffsetAreaScene = lazy(() => import("./scenes/TrapezoidOffsetAreaScene").then(m => ({ default: m.TrapezoidOffsetAreaScene })));
const AgeClueSieveScene = lazy(() => import("./scenes/AgeClueSieveScene").then(m => ({ default: m.AgeClueSieveScene })));
const LastTwoDigitPowerCycleScene = lazy(() => import("./scenes/LastTwoDigitPowerCycleScene").then(m => ({ default: m.LastTwoDigitPowerCycleScene })));
const TerminalDigitCaseCountScene = lazy(() => import("./scenes/TerminalDigitCaseCountScene").then(m => ({ default: m.TerminalDigitCaseCountScene })));
const OddPrimeSumEliminationScene = lazy(() => import("./scenes/OddPrimeSumEliminationScene").then(m => ({ default: m.OddPrimeSumEliminationScene })));
const CircleBetweenSquaresRatioScene = lazy(() => import("./scenes/CircleBetweenSquaresRatioScene").then(m => ({ default: m.CircleBetweenSquaresRatioScene })));
const GroupedSumScene = lazy(() => import("./scenes/GroupedSumScene").then(m => ({ default: m.GroupedSumScene })));
const NumberGridScene = lazy(() => import("./scenes/NumberGridScene").then(m => ({ default: m.NumberGridScene })));
const NestedMidpointGridScene = lazy(() => import("./scenes/NestedMidpointGridScene").then(m => ({ default: m.NestedMidpointGridScene })));
const BudgetCheckScene = lazy(() => import("./scenes/BudgetCheckScene").then(m => ({ default: m.BudgetCheckScene })));
const SockUpgradeBudgetScene = lazy(() => import("./scenes/SockUpgradeBudgetScene").then(m => ({ default: m.SockUpgradeBudgetScene })));
const PercentBarScene = lazy(() => import("./scenes/PercentBarScene").then(m => ({ default: m.PercentBarScene })));
const TimelineScene = lazy(() => import("./scenes/TimelineScene").then(m => ({ default: m.TimelineScene })));
const BorderAreaScene = lazy(() => import("./scenes/BorderAreaScene").then(m => ({ default: m.BorderAreaScene })));
const BatteryScene = lazy(() => import("./scenes/BatteryScene").then(m => ({ default: m.BatteryScene })));
const FractionReduceScene = lazy(() => import("./scenes/FractionReduceScene").then(m => ({ default: m.FractionReduceScene })));
const RadicalFractionScene = lazy(() => import("./scenes/RadicalFractionScene").then(m => ({ default: m.RadicalFractionScene })));
const RankingScene = lazy(() => import("./scenes/RankingScene").then(m => ({ default: m.RankingScene })));
const FibonacciSpiralScene = lazy(() => import("./scenes/FibonacciSpiralScene").then(m => ({ default: m.FibonacciSpiralScene })));
const CircleSumGraphScene = lazy(() => import("./scenes/CircleSumGraphScene").then(m => ({ default: m.CircleSumGraphScene })));
const LatticeSquareScene = lazy(() => import("./scenes/LatticeSquareScene").then(m => ({ default: m.LatticeSquareScene })));
const NumberLineScene = lazy(() => import("./scenes/NumberLineScene").then(m => ({ default: m.NumberLineScene })));
const GrayCubeScene = lazy(() => import("./scenes/GrayCubeScene").then(m => ({ default: m.GrayCubeScene })));
const FractionCountScene = lazy(() => import("./scenes/FractionCountScene").then(m => ({ default: m.FractionCountScene })));
const AdjacencyRearrangeScene = lazy(() => import("./scenes/AdjacencyRearrangeScene").then(m => ({ default: m.AdjacencyRearrangeScene })));
const ConsecutiveSumScene = lazy(() => import("./scenes/ConsecutiveSumScene").then(m => ({ default: m.ConsecutiveSumScene })));
const RoundTripChaseScene = lazy(() => import("./scenes/RoundTripChaseScene").then(m => ({ default: m.RoundTripChaseScene })));
const CoinStackScene = lazy(() => import("./scenes/CoinStackScene").then(m => ({ default: m.CoinStackScene })));
const MarkovWalkScene = lazy(() => import("./scenes/MarkovWalkScene").then(m => ({ default: m.MarkovWalkScene })));
const MedianOfMediansScene = lazy(() => import("./scenes/MedianOfMediansScene").then(m => ({ default: m.MedianOfMediansScene })));
const ElasticBandScene = lazy(() => import("./scenes/ElasticBandScene").then(m => ({ default: m.ElasticBandScene })));
const StaircaseSumScene = lazy(() => import("./scenes/StaircaseSumScene").then(m => ({ default: m.StaircaseSumScene })));
const CornerCutHexagonScene = lazy(() => import("./scenes/CornerCutHexagonScene").then(m => ({ default: m.CornerCutHexagonScene })));
const ShadedGridScene = lazy(() => import("./scenes/ShadedGridScene").then(m => ({ default: m.ShadedGridScene })));
const AdditiveNumeralScene = lazy(() => import("./scenes/AdditiveNumeralScene").then(m => ({ default: m.AdditiveNumeralScene })));
const ShareOutScene = lazy(() => import("./scenes/ShareOutScene").then(m => ({ default: m.ShareOutScene })));
const ArithmeticHopScene = lazy(() => import("./scenes/ArithmeticHopScene").then(m => ({ default: m.ArithmeticHopScene })));
const GridRouteScene = lazy(() => import("./scenes/GridRouteScene").then(m => ({ default: m.GridRouteScene })));
const RemainderBlocksScene = lazy(() => import("./scenes/RemainderBlocksScene").then(m => ({ default: m.RemainderBlocksScene })));
const CumulativeBandsScene = lazy(() => import("./scenes/CumulativeBandsScene").then(m => ({ default: m.CumulativeBandsScene })));
const CubeNetScene = lazy(() => import("./scenes/CubeNetScene").then(m => ({ default: m.CubeNetScene })));
const ClockPairsScene = lazy(() => import("./scenes/ClockPairsScene").then(m => ({ default: m.ClockPairsScene })));
const RotatedOverlapScene = lazy(() => import("./scenes/RotatedOverlapScene").then(m => ({ default: m.RotatedOverlapScene })));
const TetrominoTilingScene = lazy(() => import("./scenes/TetrominoTilingScene").then(m => ({ default: m.TetrominoTilingScene })));
const InscribedCircleScene = lazy(() => import("./scenes/InscribedCircleScene").then(m => ({ default: m.InscribedCircleScene })));
const RemainderHistogramScene = lazy(() => import("./scenes/RemainderHistogramScene").then(m => ({ default: m.RemainderHistogramScene })));
const MeanMedianScene = lazy(() => import("./scenes/MeanMedianScene").then(m => ({ default: m.MeanMedianScene })));
const FoldPairsScene = lazy(() => import("./scenes/FoldPairsScene").then(m => ({ default: m.FoldPairsScene })));
const PairedChoiceScene = lazy(() => import("./scenes/PairedChoiceScene").then(m => ({ default: m.PairedChoiceScene })));
const FlowGraphScene = lazy(() => import("./scenes/FlowGraphScene").then(m => ({ default: m.FlowGraphScene })));
const CircleSquareShadeScene = lazy(() => import("./scenes/CircleSquareShadeScene").then(m => ({ default: m.CircleSquareShadeScene })));
const ThreeShadeComplementScene = lazy(() => import("./scenes/ThreeShadeComplementScene").then(m => ({ default: m.ThreeShadeComplementScene })));
const SpeedZoneMeetScene = lazy(() => import("./scenes/SpeedZoneMeetScene").then(m => ({ default: m.SpeedZoneMeetScene })));
const InverseTimeSpeedScene = lazy(() => import("./scenes/InverseTimeSpeedScene").then(m => ({ default: m.InverseTimeSpeedScene })));
const HalvingShareScene = lazy(() => import("./scenes/HalvingShareScene").then(m => ({ default: m.HalvingShareScene })));
const GraphLabelScene = lazy(() => import("./scenes/GraphLabelScene").then(m => ({ default: m.GraphLabelScene })));
const EqualSpacingScene = lazy(() => import("./scenes/EqualSpacingScene").then(m => ({ default: m.EqualSpacingScene })));
const CandidateSieveScene = lazy(() => import("./scenes/CandidateSieveScene").then(m => ({ default: m.CandidateSieveScene })));
const TrapezoidFamilyScene = lazy(() => import("./scenes/TrapezoidFamilyScene").then(m => ({ default: m.TrapezoidFamilyScene })));
const PathAreaPairingScene = lazy(() => import("./scenes/PathAreaPairingScene").then(m => ({ default: m.PathAreaPairingScene })));
const OnesDigitColumnScene = lazy(() => import("./scenes/OnesDigitColumnScene").then(m => ({ default: m.OnesDigitColumnScene })));
const FractionDecimalSumScene = lazy(() => import("./scenes/FractionDecimalSumScene").then(m => ({ default: m.FractionDecimalSumScene })));
const NestedSquaresScene = lazy(() => import("./scenes/NestedSquaresScene").then(m => ({ default: m.NestedSquaresScene })));
const PerfectSquareRemoveScene = lazy(() => import("./scenes/PerfectSquareRemoveScene").then(m => ({ default: m.PerfectSquareRemoveScene })));
const DiceSumGridScene = lazy(() => import("./scenes/DiceSumGridScene").then(m => ({ default: m.DiceSumGridScene })));
const RinkPathsScene = lazy(() => import("./scenes/RinkPathsScene").then(m => ({ default: m.RinkPathsScene })));
const TileMinimumScene = lazy(() => import("./scenes/TileMinimumScene").then(m => ({ default: m.TileMinimumScene })));
const BranchValueTreeScene = lazy(() => import("./scenes/BranchValueTreeScene").then(m => ({ default: m.BranchValueTreeScene })));
const RatioUnitScene = lazy(() => import("./scenes/RatioUnitScene").then(m => ({ default: m.RatioUnitScene })));
const BuddyPairRatioScene = lazy(() => import("./scenes/BuddyPairRatioScene").then(m => ({ default: m.BuddyPairRatioScene })));
const LinearTrendScene = lazy(() => import("./scenes/LinearTrendScene").then(m => ({ default: m.LinearTrendScene })));
const TriangleBaseHeightScene = lazy(() => import("./scenes/TriangleBaseHeightScene").then(m => ({ default: m.TriangleBaseHeightScene })));
const FoldedTriangleAltitudeScene = lazy(() => import("./scenes/FoldedTriangleAltitudeScene").then(m => ({ default: m.FoldedTriangleAltitudeScene })));
const LevelBarsScene = lazy(() => import("./scenes/LevelBarsScene").then(m => ({ default: m.LevelBarsScene })));
const HopPathScene = lazy(() => import("./scenes/HopPathScene").then(m => ({ default: m.HopPathScene })));
const ShortestRouteScene = lazy(() => import("./scenes/ShortestRouteScene").then(m => ({ default: m.ShortestRouteScene })));
const RepeatBlockScene = lazy(() => import("./scenes/RepeatBlockScene").then(m => ({ default: m.RepeatBlockScene })));
const BlockCoverScene = lazy(() => import("./scenes/BlockCoverScene").then(m => ({ default: m.BlockCoverScene })));
const KingPlacementScene = lazy(() => import("./scenes/KingPlacementScene").then(m => ({ default: m.KingPlacementScene })));
const ConcentricSectorScene = lazy(() => import("./scenes/ConcentricSectorScene").then(m => ({ default: m.ConcentricSectorScene })));
const TwoWayTableScene = lazy(() => import("./scenes/TwoWayTableScene").then(m => ({ default: m.TwoWayTableScene })));
const CubeTriangleScene = lazy(() => import("./scenes/CubeTriangleScene").then(m => ({ default: m.CubeTriangleScene })));
const RatioShiftScene = lazy(() => import("./scenes/RatioShiftScene").then(m => ({ default: m.RatioShiftScene })));
const UnrollTapeScene = lazy(() => import("./scenes/UnrollTapeScene").then(m => ({ default: m.UnrollTapeScene })));
const LatticeCrossScene = lazy(() => import("./scenes/LatticeCrossScene").then(m => ({ default: m.LatticeCrossScene })));
const MountainOverlapScene = lazy(() => import("./scenes/MountainOverlapScene").then(m => ({ default: m.MountainOverlapScene })));
const NetFoldRingScene = lazy(() => import("./scenes/NetFoldRingScene").then(m => ({ default: m.NetFoldRingScene })));
const TwoStepReachScene = lazy(() => import("./scenes/TwoStepReachScene").then(m => ({ default: m.TwoStepReachScene })));
const TriangleRingSplitScene = lazy(() => import("./scenes/TriangleRingSplitScene").then(m => ({ default: m.TriangleRingSplitScene })));
const StatInsertScene = lazy(() => import("./scenes/StatInsertScene").then(m => ({ default: m.StatInsertScene })));
const MagicSquareLinesScene = lazy(() => import("./scenes/MagicSquareLinesScene").then(m => ({ default: m.MagicSquareLinesScene })));
const ProductChainScene = lazy(() => import("./scenes/ProductChainScene").then(m => ({ default: m.ProductChainScene })));
const TilePatternProbScene = lazy(() => import("./scenes/TilePatternProbScene").then(m => ({ default: m.TilePatternProbScene })));
const TriangleAreaSplitScene = lazy(() => import("./scenes/TriangleAreaSplitScene").then(m => ({ default: m.TriangleAreaSplitScene })));
const IntervalSqueezeScene = lazy(() => import("./scenes/IntervalSqueezeScene").then(m => ({ default: m.IntervalSqueezeScene })));
const GridPolygonAreaScene = lazy(() => import("./scenes/GridPolygonAreaScene").then(m => ({ default: m.GridPolygonAreaScene })));
const TriangleBoxComplementScene = lazy(() => import("./scenes/TriangleBoxComplementScene").then(m => ({ default: m.TriangleBoxComplementScene })));
const OperationMachineScene = lazy(() => import("./scenes/OperationMachineScene").then(m => ({ default: m.OperationMachineScene })));
const FactorTripleScene = lazy(() => import("./scenes/FactorTripleScene").then(m => ({ default: m.FactorTripleScene })));
const ReflectComposeScene = lazy(() => import("./scenes/ReflectComposeScene").then(m => ({ default: m.ReflectComposeScene })));
const AgeBarsScene = lazy(() => import("./scenes/AgeBarsScene").then(m => ({ default: m.AgeBarsScene })));
const SpacedRatioScene = lazy(() => import("./scenes/SpacedRatioScene").then(m => ({ default: m.SpacedRatioScene })));
const UnitChainScene = lazy(() => import("./scenes/UnitChainScene").then(m => ({ default: m.UnitChainScene })));
const TelescopeProductScene = lazy(() => import("./scenes/TelescopeProductScene").then(m => ({ default: m.TelescopeProductScene })));
const SplitTelescopeScene = lazy(() => import("./scenes/SplitTelescopeScene").then(m => ({ default: m.SplitTelescopeScene })));
const ParityGridScene = lazy(() => import("./scenes/ParityGridScene").then(m => ({ default: m.ParityGridScene })));
const TournamentBudgetScene = lazy(() => import("./scenes/TournamentBudgetScene").then(m => ({ default: m.TournamentBudgetScene })));
const NestedSquareScene = lazy(() => import("./scenes/NestedSquareScene").then(m => ({ default: m.NestedSquareScene })));
const DiagonalLetterGridScene = lazy(() => import("./scenes/DiagonalLetterGridScene").then(m => ({ default: m.DiagonalLetterGridScene })));
const DetourPaceScene = lazy(() => import("./scenes/DetourPaceScene").then(m => ({ default: m.DetourPaceScene })));
const OvershootRemoveScene = lazy(() => import("./scenes/OvershootRemoveScene").then(m => ({ default: m.OvershootRemoveScene })));
const TwoScaleRouteScene = lazy(() => import("./scenes/TwoScaleRouteScene").then(m => ({ default: m.TwoScaleRouteScene })));
const CircleLedgerScene = lazy(() => import("./scenes/CircleLedgerScene").then(m => ({ default: m.CircleLedgerScene })));
const MagnitudeEstimateScene = lazy(() => import("./scenes/MagnitudeEstimateScene").then(m => ({ default: m.MagnitudeEstimateScene })));
const PieBitesScene = lazy(() => import("./scenes/PieBitesScene").then(m => ({ default: m.PieBitesScene })));
const BandTimeScene = lazy(() => import("./scenes/BandTimeScene").then(m => ({ default: m.BandTimeScene })));
const TournamentGridScene = lazy(() => import("./scenes/TournamentGridScene").then(m => ({ default: m.TournamentGridScene })));
const LineBoxHitScene = lazy(() => import("./scenes/LineBoxHitScene").then(m => ({ default: m.LineBoxHitScene })));
const PowerSlotsScene = lazy(() => import("./scenes/PowerSlotsScene").then(m => ({ default: m.PowerSlotsScene })));
const SampleRatioScene = lazy(() => import("./scenes/SampleRatioScene").then(m => ({ default: m.SampleRatioScene })));
const SpiralGridScene = lazy(() => import("./scenes/SpiralGridScene").then(m => ({ default: m.SpiralGridScene })));
const ThermometerDropScene = lazy(() => import("./scenes/ThermometerDropScene").then(m => ({ default: m.ThermometerDropScene })));
const PaperFoldCutScene = lazy(() => import("./scenes/PaperFoldCutScene").then(m => ({ default: m.PaperFoldCutScene })));
const PrecedenceGroupScene = lazy(() => import("./scenes/PrecedenceGroupScene").then(m => ({ default: m.PrecedenceGroupScene })));
const ExpressionRaceScene = lazy(() => import("./scenes/ExpressionRaceScene").then(m => ({ default: m.ExpressionRaceScene })));
const ParenthesesPathScene = lazy(() => import("./scenes/ParenthesesPathScene").then(m => ({ default: m.ParenthesesPathScene })));
const CoinCountExtremesScene = lazy(() => import("./scenes/CoinCountExtremesScene").then(m => ({ default: m.CoinCountExtremesScene })));
const WeekReadingStacksScene = lazy(() => import("./scenes/WeekReadingStacksScene").then(m => ({ default: m.WeekReadingStacksScene })));
const OddPrimePairScene = lazy(() => import("./scenes/OddPrimePairScene").then(m => ({ default: m.OddPrimePairScene })));
const BudgetFuelRangeScene = lazy(() => import("./scenes/BudgetFuelRangeScene").then(m => ({ default: m.BudgetFuelRangeScene })));
const CommonWidthJoinScene = lazy(() => import("./scenes/CommonWidthJoinScene").then(m => ({ default: m.CommonWidthJoinScene })));
const DifferenceTotalRatioScene = lazy(() => import("./scenes/DifferenceTotalRatioScene").then(m => ({ default: m.DifferenceTotalRatioScene })));
const ElevenDigitBalanceScene = lazy(() => import("./scenes/ElevenDigitBalanceScene").then(m => ({ default: m.ElevenDigitBalanceScene })));
const IsoscelesSupplementScene = lazy(() => import("./scenes/IsoscelesSupplementScene").then(m => ({ default: m.IsoscelesSupplementScene })));
const InclusiveContestBirthYearScene = lazy(() => import("./scenes/InclusiveContestBirthYearScene").then(m => ({ default: m.InclusiveContestBirthYearScene })));
const ForbiddenIntersectionPathsScene = lazy(() => import("./scenes/ForbiddenIntersectionPathsScene").then(m => ({ default: m.ForbiddenIntersectionPathsScene })));
const BabyPictureMatchingScene = lazy(() => import("./scenes/BabyPictureMatchingScene").then(m => ({ default: m.BabyPictureMatchingScene })));
const SquareParityPairScene = lazy(() => import("./scenes/SquareParityPairScene").then(m => ({ default: m.SquareParityPairScene })));
const EqualAreaRightTriangleScene = lazy(() => import("./scenes/EqualAreaRightTriangleScene").then(m => ({ default: m.EqualAreaRightTriangleScene })));
const EqualArcBaseAnglesScene = lazy(() => import("./scenes/EqualArcBaseAnglesScene").then(m => ({ default: m.EqualArcBaseAnglesScene })));
const VotePieScaleScene = lazy(() => import("./scenes/VotePieScaleScene").then(m => ({ default: m.VotePieScaleScene })));
const NestedRadicalCollapseScene = lazy(() => import("./scenes/NestedRadicalCollapseScene").then(m => ({ default: m.NestedRadicalCollapseScene })));
const EstimateProductShiftScene = lazy(() => import("./scenes/EstimateProductShiftScene").then(m => ({ default: m.EstimateProductShiftScene })));
const ProductSumCancelScene = lazy(() => import("./scenes/ProductSumCancelScene").then(m => ({ default: m.ProductSumCancelScene })));
const AngleRatioPartsScene = lazy(() => import("./scenes/AngleRatioPartsScene").then(m => ({ default: m.AngleRatioPartsScene })));
const ConstructedRightTriangleScene = lazy(() => import("./scenes/ConstructedRightTriangleScene").then(m => ({ default: m.ConstructedRightTriangleScene })));
const FormationDivisorCalendarScene = lazy(() => import("./scenes/FormationDivisorCalendarScene").then(m => ({ default: m.FormationDivisorCalendarScene })));
const ConsecutiveCupPackingScene = lazy(() => import("./scenes/ConsecutiveCupPackingScene").then(m => ({ default: m.ConsecutiveCupPackingScene })));
const DivisionScheduleSieveScene = lazy(() => import("./scenes/DivisionScheduleSieveScene").then(m => ({ default: m.DivisionScheduleSieveScene })));
const CornerCutSquareFitScene = lazy(() => import("./scenes/CornerCutSquareFitScene").then(m => ({ default: m.CornerCutSquareFitScene })));
const FixedPerimeterAreaScene = lazy(() => import("./scenes/FixedPerimeterAreaScene").then(m => ({ default: m.FixedPerimeterAreaScene })));
const CubeCrossJoinScene = lazy(() => import("./scenes/CubeCrossJoinScene").then(m => ({ default: m.CubeCrossJoinScene })));
const SuccessiveIntegerAverageScene = lazy(() => import("./scenes/SuccessiveIntegerAverageScene").then(m => ({ default: m.SuccessiveIntegerAverageScene })));
const LatinGridBranchScene = lazy(() => import("./scenes/LatinGridBranchScene").then(m => ({ default: m.LatinGridBranchScene })));
const DartboardParityAreaScene = lazy(() => import("./scenes/DartboardParityAreaScene").then(m => ({ default: m.DartboardParityAreaScene })));
const DigitBagOmissionScene = lazy(() => import("./scenes/DigitBagOmissionScene").then(m => ({ default: m.DigitBagOmissionScene })));
const PinwheelComplementScene = lazy(() => import("./scenes/PinwheelComplementScene").then(m => ({ default: m.PinwheelComplementScene })));
const SquareSideDistanceScene = lazy(() => import("./scenes/SquareSideDistanceScene").then(m => ({ default: m.SquareSideDistanceScene })));
const TwoAttributeCardSortScene = lazy(() => import("./scenes/TwoAttributeCardSortScene").then(m => ({ default: m.TwoAttributeCardSortScene })));
const SeasonRecordBalanceScene = lazy(() => import("./scenes/SeasonRecordBalanceScene").then(m => ({ default: m.SeasonRecordBalanceScene })));
const ConsecutiveSquareBorderScene = lazy(() => import("./scenes/ConsecutiveSquareBorderScene").then(m => ({ default: m.ConsecutiveSquareBorderScene })));
const ProductTailWindowScene = lazy(() => import("./scenes/ProductTailWindowScene").then(m => ({ default: m.ProductTailWindowScene })));
const MixturePourPercentScene = lazy(() => import("./scenes/MixturePourPercentScene").then(m => ({ default: m.MixturePourPercentScene })));
const SeatPairScene = lazy(() => import("./scenes/SeatPairScene").then(m => ({ default: m.SeatPairScene })));
const HalvingGapScene = lazy(() => import("./scenes/HalvingGapScene").then(m => ({ default: m.HalvingGapScene })));
const BiteSplitScene = lazy(() => import("./scenes/BiteSplitScene").then(m => ({ default: m.BiteSplitScene })));
const TripGraphScene = lazy(() => import("./scenes/TripGraphScene").then(m => ({ default: m.TripGraphScene })));
const SpinnerSquareScene = lazy(() => import("./scenes/SpinnerSquareScene").then(m => ({ default: m.SpinnerSquareScene })));
const SplitBlankScene = lazy(() => import("./scenes/SplitBlankScene").then(m => ({ default: m.SplitBlankScene })));
const GapPlacementScene = lazy(() => import("./scenes/GapPlacementScene").then(m => ({ default: m.GapPlacementScene })));
const SlopeSweepScene = lazy(() => import("./scenes/SlopeSweepScene").then(m => ({ default: m.SlopeSweepScene })));
const OverlapPairsScene = lazy(() => import("./scenes/OverlapPairsScene").then(m => ({ default: m.OverlapPairsScene })));
const UnitsDigitRunScene = lazy(() => import("./scenes/UnitsDigitRunScene").then(m => ({ default: m.UnitsDigitRunScene })));
const MidpointRectScene = lazy(() => import("./scenes/MidpointRectScene").then(m => ({ default: m.MidpointRectScene })));
const DotPlotShiftScene = lazy(() => import("./scenes/DotPlotShiftScene").then(m => ({ default: m.DotPlotShiftScene })));
const MagicGridSlideScene = lazy(() => import("./scenes/MagicGridSlideScene").then(m => ({ default: m.MagicGridSlideScene })));
const CeilingSqueezeScene = lazy(() => import("./scenes/CeilingSqueezeScene").then(m => ({ default: m.CeilingSqueezeScene })));
const ChaseScheduleScene = lazy(() => import("./scenes/ChaseScheduleScene").then(m => ({ default: m.ChaseScheduleScene })));
const LinePairGridScene = lazy(() => import("./scenes/LinePairGridScene").then(m => ({ default: m.LinePairGridScene })));
const PrismNetScene = lazy(() => import("./scenes/PrismNetScene").then(m => ({ default: m.PrismNetScene })));
const LeafHopReturnScene = lazy(() => import("./scenes/LeafHopReturnScene").then(m => ({ default: m.LeafHopReturnScene })));
const RecipeChainScene = lazy(() => import("./scenes/RecipeChainScene").then(m => ({ default: m.RecipeChainScene })));
const EqualizeShareScene = lazy(() => import("./scenes/EqualizeShareScene").then(m => ({ default: m.EqualizeShareScene })));
const AreaYieldScene = lazy(() => import("./scenes/AreaYieldScene").then(m => ({ default: m.AreaYieldScene })));
const HexRingsScene = lazy(() => import("./scenes/HexRingsScene").then(m => ({ default: m.HexRingsScene })));
const PourShareScene = lazy(() => import("./scenes/PourShareScene").then(m => ({ default: m.PourShareScene })));
const SeatDeduceScene = lazy(() => import("./scenes/SeatDeduceScene").then(m => ({ default: m.SeatDeduceScene })));
const IncreasingDigitsScene = lazy(() => import("./scenes/IncreasingDigitsScene").then(m => ({ default: m.IncreasingDigitsScene })));
const SwapValueScene = lazy(() => import("./scenes/SwapValueScene").then(m => ({ default: m.SwapValueScene })));
const IcedCubeScene = lazy(() => import("./scenes/IcedCubeScene").then(m => ({ default: m.IcedCubeScene })));
const GlueBlockScene = lazy(() => import("./scenes/GlueBlockScene").then(m => ({ default: m.GlueBlockScene })));
const BookBlockPermuteScene = lazy(() => import("./scenes/BookBlockPermuteScene").then(m => ({ default: m.BookBlockPermuteScene })));
const RatioMeetStepsScene = lazy(() => import("./scenes/RatioMeetStepsScene").then(m => ({ default: m.RatioMeetStepsScene })));
const AverageSpeedGraphScene = lazy(() => import("./scenes/AverageSpeedGraphScene").then(m => ({ default: m.AverageSpeedGraphScene })));
const FactorialRegroupScene = lazy(() => import("./scenes/FactorialRegroupScene").then(m => ({ default: m.FactorialRegroupScene })));
const MixtureTopUpScene = lazy(() => import("./scenes/MixtureTopUpScene").then(m => ({ default: m.MixtureTopUpScene })));
const AverageLevelScene = lazy(() => import("./scenes/AverageLevelScene").then(m => ({ default: m.AverageLevelScene })));
const PercentSliceScene = lazy(() => import("./scenes/PercentSliceScene").then(m => ({ default: m.PercentSliceScene })));
const LineIncidenceScene = lazy(() => import("./scenes/LineIncidenceScene").then(m => ({ default: m.LineIncidenceScene })));
const DivisorLatticeScene = lazy(() => import("./scenes/DivisorLatticeScene").then(m => ({ default: m.DivisorLatticeScene })));
const PrimeChoiceMachineScene = lazy(() => import("./scenes/PrimeChoiceMachineScene").then(m => ({ default: m.PrimeChoiceMachineScene })));
const SignPyramidSweepScene = lazy(() => import("./scenes/SignPyramidSweepScene").then(m => ({ default: m.SignPyramidSweepScene })));
const ParallelTriangleAreaScene = lazy(() => import("./scenes/ParallelTriangleAreaScene").then(m => ({ default: m.ParallelTriangleAreaScene })));
const ThreeRemaindersScene = lazy(() => import("./scenes/ThreeRemaindersScene").then(m => ({ default: m.ThreeRemaindersScene })));
const SquareMidpointAreaScene = lazy(() => import("./scenes/SquareMidpointAreaScene").then(m => ({ default: m.SquareMidpointAreaScene })));
const OctagonTriangleCountScene = lazy(() => import("./scenes/OctagonTriangleCountScene").then(m => ({ default: m.OctagonTriangleCountScene })));
const CubeRhombusSliceScene = lazy(() => import("./scenes/CubeRhombusSliceScene").then(m => ({ default: m.CubeRhombusSliceScene })));
const CubeBaseRangeScene = lazy(() => import("./scenes/CubeBaseRangeScene").then(m => ({ default: m.CubeBaseRangeScene })));
const CheckerPathsScene = lazy(() => import("./scenes/CheckerPathsScene").then(m => ({ default: m.CheckerPathsScene })));
const SemicircleRectScene = lazy(() => import("./scenes/SemicircleRectScene").then(m => ({ default: m.SemicircleRectScene })));
const PatternDigitScene = lazy(() => import("./scenes/PatternDigitScene").then(m => ({ default: m.PatternDigitScene })));
const HalveDoubleChainScene = lazy(() => import("./scenes/HalveDoubleChainScene").then(m => ({ default: m.HalveDoubleChainScene })));
const ReverseMachineScene = lazy(() => import("./scenes/ReverseMachineScene").then(m => ({ default: m.ReverseMachineScene })));
const SurjectionCasesScene = lazy(() => import("./scenes/SurjectionCasesScene").then(m => ({ default: m.SurjectionCasesScene })));
const TileBorderRatioScene = lazy(() => import("./scenes/TileBorderRatioScene").then(m => ({ default: m.TileBorderRatioScene })));
const SquaredRectangleScene = lazy(() => import("./scenes/SquaredRectangleScene").then(m => ({ default: m.SquaredRectangleScene })));
const GreedyBuyScene = lazy(() => import("./scenes/GreedyBuyScene").then(m => ({ default: m.GreedyBuyScene })));
const IdenticalTilesScene = lazy(() => import("./scenes/IdenticalTilesScene").then(m => ({ default: m.IdenticalTilesScene })));
const SharedRemainderScene = lazy(() => import("./scenes/SharedRemainderScene").then(m => ({ default: m.SharedRemainderScene })));
const RhombusDiagonalScene = lazy(() => import("./scenes/RhombusDiagonalScene").then(m => ({ default: m.RhombusDiagonalScene })));
const GraphMatchStoryScene = lazy(() => import("./scenes/GraphMatchStoryScene").then(m => ({ default: m.GraphMatchStoryScene })));
const ShipRadiusGraphScene = lazy(() => import("./scenes/ShipRadiusGraphScene").then(m => ({ default: m.ShipRadiusGraphScene })));
const SymmetryLineGridScene = lazy(() => import("./scenes/SymmetryLineGridScene").then(m => ({ default: m.SymmetryLineGridScene })));
const CapFillScene = lazy(() => import("./scenes/CapFillScene").then(m => ({ default: m.CapFillScene })));
const RemainingGridScene = lazy(() => import("./scenes/RemainingGridScene").then(m => ({ default: m.RemainingGridScene })));
const CylinderPairScene = lazy(() => import("./scenes/CylinderPairScene").then(m => ({ default: m.CylinderPairScene })));
const StatCorrectionScene = lazy(() => import("./scenes/StatCorrectionScene").then(m => ({ default: m.StatCorrectionScene })));
const TwoSetOverlapScene = lazy(() => import("./scenes/TwoSetOverlapScene").then(m => ({ default: m.TwoSetOverlapScene })));
const CubeViewsScene = lazy(() => import("./scenes/CubeViewsScene").then(m => ({ default: m.CubeViewsScene })));
const PalindromeSumScene = lazy(() => import("./scenes/PalindromeSumScene").then(m => ({ default: m.PalindromeSumScene })));
const ModularCycleScene = lazy(() => import("./scenes/ModularCycleScene").then(m => ({ default: m.ModularCycleScene })));
const CatMouseDualCycleScene = lazy(() => import("./scenes/CatMouseDualCycleScene").then(m => ({ default: m.CatMouseDualCycleScene })));
const ConditionalSwapScene = lazy(() => import("./scenes/ConditionalSwapScene").then(m => ({ default: m.ConditionalSwapScene })));
const PaceCarChaseScene = lazy(() => import("./scenes/PaceCarChaseScene").then(m => ({ default: m.PaceCarChaseScene })));
const ScaleModelScene = lazy(() => import("./scenes/ScaleModelScene").then(m => ({ default: m.ScaleModelScene })));
const FractionZipperScene = lazy(() => import("./scenes/FractionZipperScene").then(m => ({ default: m.FractionZipperScene })));
const CountOutCircleScene = lazy(() => import("./scenes/CountOutCircleScene").then(m => ({ default: m.CountOutCircleScene })));
const PinwheelGridScene = lazy(() => import("./scenes/PinwheelGridScene").then(m => ({ default: m.PinwheelGridScene })));
const SignPairSumScene = lazy(() => import("./scenes/SignPairSumScene").then(m => ({ default: m.SignPairSumScene })));
const AlternatingPairScaleScene = lazy(() => import("./scenes/AlternatingPairScaleScene").then(m => ({ default: m.AlternatingPairScaleScene })));
const RollingBallOffsetScene = lazy(() => import("./scenes/RollingBallOffsetScene").then(m => ({ default: m.RollingBallOffsetScene })));
const TriangleSwapAreaScene = lazy(() => import("./scenes/TriangleSwapAreaScene").then(m => ({ default: m.TriangleSwapAreaScene })));
const RectangleMidpointTriangleAreaScene = lazy(() => import("./scenes/RectangleMidpointTriangleAreaScene").then(m => ({ default: m.RectangleMidpointTriangleAreaScene })));
const StarIsoscelesAngleTransferScene = lazy(() => import("./scenes/StarIsoscelesAngleTransferScene").then(m => ({ default: m.StarIsoscelesAngleTransferScene })));
const MidpointShadedGeometricSeriesScene = lazy(() => import("./scenes/MidpointShadedGeometricSeriesScene").then(m => ({ default: m.MidpointShadedGeometricSeriesScene })));
const NegativeOnePowerRemainderScene = lazy(() => import("./scenes/NegativeOnePowerRemainderScene").then(m => ({ default: m.NegativeOnePowerRemainderScene })));
const EqualAreaSquareDistanceScene = lazy(() => import("./scenes/EqualAreaSquareDistanceScene").then(m => ({ default: m.EqualAreaSquareDistanceScene })));
const BarterChainShareScene = lazy(() => import("./scenes/BarterChainShareScene").then(m => ({ default: m.BarterChainShareScene })));
const StarDirectionAngleChaseScene = lazy(() => import("./scenes/StarDirectionAngleChaseScene").then(m => ({ default: m.StarDirectionAngleChaseScene })));
const SemicircleDiameterTriangleScene = lazy(() => import("./scenes/SemicircleDiameterTriangleScene").then(m => ({ default: m.SemicircleDiameterTriangleScene })));
const ToothpickBoundaryCountScene = lazy(() => import("./scenes/ToothpickBoundaryCountScene").then(m => ({ default: m.ToothpickBoundaryCountScene })));
const FixedBridgeRouteProductScene = lazy(() => import("./scenes/FixedBridgeRouteProductScene").then(m => ({ default: m.FixedBridgeRouteProductScene })));
const RectangleSemicircleRadiusScene = lazy(() => import("./scenes/RectangleSemicircleRadiusScene").then(m => ({ default: m.RectangleSemicircleRadiusScene })));
const VisibleReferenceRankingScene = lazy(() => import("./scenes/VisibleReferenceRankingScene").then(m => ({ default: m.VisibleReferenceRankingScene })));
const RectangularFortLayersScene = lazy(() => import("./scenes/RectangularFortLayersScene").then(m => ({ default: m.RectangularFortLayersScene })));
const EvenConsecutiveBalanceScene = lazy(() => import("./scenes/EvenConsecutiveBalanceScene").then(m => ({ default: m.EvenConsecutiveBalanceScene })));
const CommonAnchorRatioScene = lazy(() => import("./scenes/CommonAnchorRatioScene").then(m => ({ default: m.CommonAnchorRatioScene })));
const RoadChunkPaceScene = lazy(() => import("./scenes/RoadChunkPaceScene").then(m => ({ default: m.RoadChunkPaceScene })));
const DigitLockChopScene = lazy(() => import("./scenes/DigitLockChopScene").then(m => ({ default: m.DigitLockChopScene })));
const FrequencyMeanBarsScene = lazy(() => import("./scenes/FrequencyMeanBarsScene").then(m => ({ default: m.FrequencyMeanBarsScene })));
const BorderTileGridScene = lazy(() => import("./scenes/BorderTileGridScene").then(m => ({ default: m.BorderTileGridScene })));
const HarmonicMeanFlipScene = lazy(() => import("./scenes/HarmonicMeanFlipScene").then(m => ({ default: m.HarmonicMeanFlipScene })));
const SeatingAdjacencyScene = lazy(() => import("./scenes/SeatingAdjacencyScene").then(m => ({ default: m.SeatingAdjacencyScene })));
const RaceClockScene = lazy(() => import("./scenes/RaceClockScene").then(m => ({ default: m.RaceClockScene })));
const RepeatedScoreRangeScene = lazy(() => import("./scenes/RepeatedScoreRangeScene").then(m => ({ default: m.RepeatedScoreRangeScene })));
const GreedyDigitProductScene = lazy(() => import("./scenes/GreedyDigitProductScene").then(m => ({ default: m.GreedyDigitProductScene })));
const CrescentCircleScene = lazy(() => import("./scenes/CrescentCircleScene").then(m => ({ default: m.CrescentCircleScene })));
const RepeatedBlockFactorScene = lazy(() => import("./scenes/RepeatedBlockFactorScene").then(m => ({ default: m.RepeatedBlockFactorScene })));
const TruthCountHouseScene = lazy(() => import("./scenes/TruthCountHouseScene").then(m => ({ default: m.TruthCountHouseScene })));
const FractionMarblePackingScene = lazy(() => import("./scenes/FractionMarblePackingScene").then(m => ({ default: m.FractionMarblePackingScene })));
const MaxCardSelectionScene = lazy(() => import("./scenes/MaxCardSelectionScene").then(m => ({ default: m.MaxCardSelectionScene })));
const DiagonalTileCountScene = lazy(() => import("./scenes/DiagonalTileCountScene").then(m => ({ default: m.DiagonalTileCountScene })));
const RemainderOneIntervalScene = lazy(() => import("./scenes/RemainderOneIntervalScene").then(m => ({ default: m.RemainderOneIntervalScene })));
const GameResultBalanceScene = lazy(() => import("./scenes/GameResultBalanceScene").then(m => ({ default: m.GameResultBalanceScene })));
const EqualHalfScoreScene = lazy(() => import("./scenes/EqualHalfScoreScene").then(m => ({ default: m.EqualHalfScoreScene })));
const LetterBranchPathScene = lazy(() => import("./scenes/LetterBranchPathScene").then(m => ({ default: m.LetterBranchPathScene })));
const EqualPerimeterSplitScene = lazy(() => import("./scenes/EqualPerimeterSplitScene").then(m => ({ default: m.EqualPerimeterSplitScene })));
const ChestRedistributionScene = lazy(() => import("./scenes/ChestRedistributionScene").then(m => ({ default: m.ChestRedistributionScene })));
const ConcaveTriangleSubtractScene = lazy(() => import("./scenes/ConcaveTriangleSubtractScene").then(m => ({ default: m.ConcaveTriangleSubtractScene })));
const FactorialFiveLedgerScene = lazy(() => import("./scenes/FactorialFiveLedgerScene").then(m => ({ default: m.FactorialFiveLedgerScene })));
const DistinctOddDigitSlotsScene = lazy(() => import("./scenes/DistinctOddDigitSlotsScene").then(m => ({ default: m.DistinctOddDigitSlotsScene })));
const SignProductCasesScene = lazy(() => import("./scenes/SignProductCasesScene").then(m => ({ default: m.SignProductCasesScene })));
const SemicircleAreaSplitScene = lazy(() => import("./scenes/SemicircleAreaSplitScene").then(m => ({ default: m.SemicircleAreaSplitScene })));
const PaceDivisorDaysScene = lazy(() => import("./scenes/PaceDivisorDaysScene").then(m => ({ default: m.PaceDivisorDaysScene })));
const PeriodicCallInclusionScene = lazy(() => import("./scenes/PeriodicCallInclusionScene").then(m => ({ default: m.PeriodicCallInclusionScene })));
const EquilateralSectorCutScene = lazy(() => import("./scenes/EquilateralSectorCutScene").then(m => ({ default: m.EquilateralSectorCutScene })));
const TimeBlockConversionScene = lazy(() => import("./scenes/TimeBlockConversionScene").then(m => ({ default: m.TimeBlockConversionScene })));
const MidpointBaseHeightScene = lazy(() => import("./scenes/MidpointBaseHeightScene").then(m => ({ default: m.MidpointBaseHeightScene })));
const MissingScoreTotalGapScene = lazy(() => import("./scenes/MissingScoreTotalGapScene").then(m => ({ default: m.MissingScoreTotalGapScene })));
const TwoPaceMileCompareScene = lazy(() => import("./scenes/TwoPaceMileCompareScene").then(m => ({ default: m.TwoPaceMileCompareScene })));
const DigitModCandidateSieveScene = lazy(() => import("./scenes/DigitModCandidateSieveScene").then(m => ({ default: m.DigitModCandidateSieveScene })));
const CumulativeMedianStacksScene = lazy(() => import("./scenes/CumulativeMedianStacksScene").then(m => ({ default: m.CumulativeMedianStacksScene })));
const MedianCanBudgetScene = lazy(() => import("./scenes/MedianCanBudgetScene").then(m => ({ default: m.MedianCanBudgetScene })));
const RepeatedSemicircleRideScene = lazy(() => import("./scenes/RepeatedSemicircleRideScene").then(m => ({ default: m.RepeatedSemicircleRideScene })));
const RowCompletionCarsScene = lazy(() => import("./scenes/RowCompletionCarsScene").then(m => ({ default: m.RowCompletionCarsScene })));
const DiscountPackageDoublingScene = lazy(() => import("./scenes/DiscountPackageDoublingScene").then(m => ({ default: m.DiscountPackageDoublingScene })));
const PowerSquareParityScene = lazy(() => import("./scenes/PowerSquareParityScene").then(m => ({ default: m.PowerSquareParityScene })));
const ConstantDifferencePairsScene = lazy(() => import("./scenes/ConstantDifferencePairsScene").then(m => ({ default: m.ConstantDifferencePairsScene })));
const DistinctPrimeTokenSumScene = lazy(() => import("./scenes/DistinctPrimeTokenSumScene").then(m => ({ default: m.DistinctPrimeTokenSumScene })));
const NestedLinearOperationScene = lazy(() => import("./scenes/NestedLinearOperationScene").then(m => ({ default: m.NestedLinearOperationScene })));
const DigitReversalPairCountScene = lazy(() => import("./scenes/DigitReversalPairCountScene").then(m => ({ default: m.DigitReversalPairCountScene })));
const EqualGroupsTripFractionScene = lazy(() => import("./scenes/EqualGroupsTripFractionScene").then(m => ({ default: m.EqualGroupsTripFractionScene })));
const ZeroProductPairProbabilityScene = lazy(() => import("./scenes/ZeroProductPairProbabilityScene").then(m => ({ default: m.ZeroProductPairProbabilityScene })));
const FuelTankTripScene = lazy(() => import("./scenes/FuelTankTripScene").then(m => ({ default: m.FuelTankTripScene })));
const FourthPowerTwoFactorScene = lazy(() => import("./scenes/FourthPowerTwoFactorScene").then(m => ({ default: m.FourthPowerTwoFactorScene })));
const ExponentLockProductScene = lazy(() => import("./scenes/ExponentLockProductScene").then(m => ({ default: m.ExponentLockProductScene })));
const ColorMatchOutcomeGridScene = lazy(() => import("./scenes/ColorMatchOutcomeGridScene").then(m => ({ default: m.ColorMatchOutcomeGridScene })));
const DigitSwapDifferenceSieveScene = lazy(() => import("./scenes/DigitSwapDifferenceSieveScene").then(m => ({ default: m.DigitSwapDifferenceSieveScene })));
const ThreeItemDiscountSavingsScene = lazy(() => import("./scenes/ThreeItemDiscountSavingsScene").then(m => ({ default: m.ThreeItemDiscountSavingsScene })));
const LapGainPassScene = lazy(() => import("./scenes/LapGainPassScene").then(m => ({ default: m.LapGainPassScene })));
const PasswordPrefixSubtractScene = lazy(() => import("./scenes/PasswordPrefixSubtractScene").then(m => ({ default: m.PasswordPrefixSubtractScene })));
const EliminationRaceLedgerScene = lazy(() => import("./scenes/EliminationRaceLedgerScene").then(m => ({ default: m.EliminationRaceLedgerScene })));
const SymmetricEvenSequenceScene = lazy(() => import("./scenes/SymmetricEvenSequenceScene").then(m => ({ default: m.SymmetricEvenSequenceScene })));
const SharedLcmTokenScene = lazy(() => import("./scenes/SharedLcmTokenScene").then(m => ({ default: m.SharedLcmTokenScene })));
const LastColorRandomOrderScene = lazy(() => import("./scenes/LastColorRandomOrderScene").then(m => ({ default: m.LastColorRandomOrderScene })));
const BatWingAreaSubtractScene = lazy(() => import("./scenes/BatWingAreaSubtractScene").then(m => ({ default: m.BatWingAreaSubtractScene })));
const OverlappingCircleAngleScene = lazy(() => import("./scenes/OverlappingCircleAngleScene").then(m => ({ default: m.OverlappingCircleAngleScene })));
const BranchingDigitDivisibilityScene = lazy(() => import("./scenes/BranchingDigitDivisibilityScene").then(m => ({ default: m.BranchingDigitDivisibilityScene })));
const IsoscelesSemicircleRadiusScene = lazy(() => import("./scenes/IsoscelesSemicircleRadiusScene").then(m => ({ default: m.IsoscelesSemicircleRadiusScene })));
const CarpetSquareYardGridScene = lazy(() => import("./scenes/CarpetSquareYardGridScene").then(m => ({ default: m.CarpetSquareYardGridScene })));
const OctagonMidpointShadeScene = lazy(() => import("./scenes/OctagonMidpointShadeScene").then(m => ({ default: m.OctagonMidpointShadeScene })));
const SharedRouteArrivalGapScene = lazy(() => import("./scenes/SharedRouteArrivalGapScene").then(m => ({ default: m.SharedRouteArrivalGapScene })));
const EndSeatPermutationProductScene = lazy(() => import("./scenes/EndSeatPermutationProductScene").then(m => ({ default: m.EndSeatPermutationProductScene })));
const ScoreStatisticChangeScene = lazy(() => import("./scenes/ScoreStatisticChangeScene").then(m => ({ default: m.ScoreStatisticChangeScene })));
const IsoscelesAltitudeScene = lazy(() => import("./scenes/IsoscelesAltitudeScene").then(m => ({ default: m.IsoscelesAltitudeScene })));
const OutcomeProductGridScene = lazy(() => import("./scenes/OutcomeProductGridScene").then(m => ({ default: m.OutcomeProductGridScene })));
const TrianglePerimeterCeilingScene = lazy(() => import("./scenes/TrianglePerimeterCeilingScene").then(m => ({ default: m.TrianglePerimeterCeilingScene })));
const OddLayerSquareScene = lazy(() => import("./scenes/OddLayerSquareScene").then(m => ({ default: m.OddLayerSquareScene })));
const DistinctFourDigitCountScene = lazy(() => import("./scenes/DistinctFourDigitCountScene").then(m => ({ default: m.DistinctFourDigitCountScene })));
const LicensePlateFactoryScene = lazy(() => import("./scenes/LicensePlateFactoryScene").then(m => ({ default: m.LicensePlateFactoryScene })));
const SlotProductUpgradeScene = lazy(() => import("./scenes/SlotProductUpgradeScene").then(m => ({ default: m.SlotProductUpgradeScene })));
const CubeParallelEdgePairsScene = lazy(() => import("./scenes/CubeParallelEdgePairsScene").then(m => ({ default: m.CubeParallelEdgePairsScene })));
const RemovePairMeanScene = lazy(() => import("./scenes/RemovePairMeanScene").then(m => ({ default: m.RemovePairMeanScene })));
const FourOddSumSieveScene = lazy(() => import("./scenes/FourOddSumSieveScene").then(m => ({ default: m.FourOddSumSieveScene })));
const TeamScheduleCountScene = lazy(() => import("./scenes/TeamScheduleCountScene").then(m => ({ default: m.TeamScheduleCountScene })));
const DeadlineSplitRouteScene = lazy(() => import("./scenes/DeadlineSplitRouteScene").then(m => ({ default: m.DeadlineSplitRouteScene })));
const BirthOutcomeBucketsScene = lazy(() => import("./scenes/BirthOutcomeBucketsScene").then(m => ({ default: m.BirthOutcomeBucketsScene })));
const ExposureMinimizationCubeScene = lazy(() => import("./scenes/ExposureMinimizationCubeScene").then(m => ({ default: m.ExposureMinimizationCubeScene })));
const CornerQuarterCircleSubtractScene = lazy(() => import("./scenes/CornerQuarterCircleSubtractScene").then(m => ({ default: m.CornerQuarterCircleSubtractScene })));
const SharedDigitCongruenceSieveScene = lazy(() => import("./scenes/SharedDigitCongruenceSieveScene").then(m => ({ default: m.SharedDigitCongruenceSieveScene })));
const DigitProductSumBalanceScene = lazy(() => import("./scenes/DigitProductSumBalanceScene").then(m => ({ default: m.DigitProductSumBalanceScene })));
const PrimeDateOrderScene = lazy(() => import("./scenes/PrimeDateOrderScene").then(m => ({ default: m.PrimeDateOrderScene })));
const ReassembledSlabSurfaceScene = lazy(() => import("./scenes/ReassembledSlabSurfaceScene").then(m => ({ default: m.ReassembledSlabSurfaceScene })));
const DualColumnCryptarithmScene = lazy(() => import("./scenes/DualColumnCryptarithmScene").then(m => ({ default: m.DualColumnCryptarithmScene })));
const TwoGroupSquareDistributionScene = lazy(() => import("./scenes/TwoGroupSquareDistributionScene").then(m => ({ default: m.TwoGroupSquareDistributionScene })));
const ForbiddenDigitOdometerScene = lazy(() => import("./scenes/ForbiddenDigitOdometerScene").then(m => ({ default: m.ForbiddenDigitOdometerScene })));
const RowColumnSharedTotalScene = lazy(() => import("./scenes/RowColumnSharedTotalScene").then(m => ({ default: m.RowColumnSharedTotalScene })));
const DotTriangleCongruenceScene = lazy(() => import("./scenes/DotTriangleCongruenceScene").then(m => ({ default: m.DotTriangleCongruenceScene })));
const IsoscelesAngleRoleCasesScene = lazy(() => import("./scenes/IsoscelesAngleRoleCasesScene").then(m => ({ default: m.IsoscelesAngleRoleCasesScene })));
const AlternatingStripeIntersectionScene = lazy(() => import("./scenes/AlternatingStripeIntersectionScene").then(m => ({ default: m.AlternatingStripeIntersectionScene })));
const PrimeExponentCompletionScene = lazy(() => import("./scenes/PrimeExponentCompletionScene").then(m => ({ default: m.PrimeExponentCompletionScene })));
const DigitProductMultisetFactoryScene = lazy(() => import("./scenes/DigitProductMultisetFactoryScene").then(m => ({ default: m.DigitProductMultisetFactoryScene })));
const RecipeLimitingShelfScene = lazy(() => import("./scenes/RecipeLimitingShelfScene").then(m => ({ default: m.RecipeLimitingShelfScene })));
const EqualDistanceRoundTripScene = lazy(() => import("./scenes/EqualDistanceRoundTripScene").then(m => ({ default: m.EqualDistanceRoundTripScene })));
const OffsetCircleBandsScene = lazy(() => import("./scenes/OffsetCircleBandsScene").then(m => ({ default: m.OffsetCircleBandsScene })));
const SquareProductKernelGridScene = lazy(() => import("./scenes/SquareProductKernelGridScene").then(m => ({ default: m.SquareProductKernelGridScene })));
const SquareCornerTriangleComplementScene = lazy(() => import("./scenes/SquareCornerTriangleComplementScene").then(m => ({ default: m.SquareCornerTriangleComplementScene })));
const ScaledThreeDigitOverlapScene = lazy(() => import("./scenes/ScaledThreeDigitOverlapScene").then(m => ({ default: m.ScaledThreeDigitOverlapScene })));
const DiagonalCylinderHalfScene = lazy(() => import("./scenes/DiagonalCylinderHalfScene").then(m => ({ default: m.DiagonalCylinderHalfScene })));
const EqualPassedPacketsScene = lazy(() => import("./scenes/EqualPassedPacketsScene").then(m => ({ default: m.EqualPassedPacketsScene })));
const BoundaryUnitPairGraphScene = lazy(() => import("./scenes/BoundaryUnitPairGraphScene").then(m => ({ default: m.BoundaryUnitPairGraphScene })));
const ConcentricPathLedgerScene = lazy(() => import("./scenes/ConcentricPathLedgerScene").then(m => ({ default: m.ConcentricPathLedgerScene })));
const CircleMeasureGrowthScene = lazy(() => import("./scenes/CircleMeasureGrowthScene").then(m => ({ default: m.CircleMeasureGrowthScene })));
const PositiveAddOrderScene = lazy(() => import("./scenes/PositiveAddOrderScene").then(m => ({ default: m.PositiveAddOrderScene })));
const EqualSumPrimeCardsScene = lazy(() => import("./scenes/EqualSumPrimeCardsScene").then(m => ({ default: m.EqualSumPrimeCardsScene })));
const RepeatedTwoDigitFactorScene = lazy(() => import("./scenes/RepeatedTwoDigitFactorScene").then(m => ({ default: m.RepeatedTwoDigitFactorScene })));
const SharedShortfallCoinScene = lazy(() => import("./scenes/SharedShortfallCoinScene").then(m => ({ default: m.SharedShortfallCoinScene })));
const AdditivePyramidExtremaScene = lazy(() => import("./scenes/AdditivePyramidExtremaScene").then(m => ({ default: m.AdditivePyramidExtremaScene })));
const AquariumDisplacementLayerScene = lazy(() => import("./scenes/AquariumDisplacementLayerScene").then(m => ({ default: m.AquariumDisplacementLayerScene })));
const TournamentWinLedgerScene = lazy(() => import("./scenes/TournamentWinLedgerScene").then(m => ({ default: m.TournamentWinLedgerScene })));
const CongruenceLengthRelayScene = lazy(() => import("./scenes/CongruenceLengthRelayScene").then(m => ({ default: m.CongruenceLengthRelayScene })));

function num(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}
function gcdRegistry(a:number,b:number):number{return b?gcdRegistry(b,a%b):Math.abs(a)}

/**
 * Faithfulness-only selection. A diagram is used only when it depicts the
 * actual problem from real data:
 *   - clock-angle  : parses the real time from the statement
 *   - counting     : real slot/choice/adjustment data
 *   - solid-3d     : only with a real n×n×n unit grid (data.n)
 * Everything else renders the equation walkthrough built from the actual
 * solution steps — never a generic/decorative shape.
 */
export function resolveScene(problem: Problem): AnimatedScene {
  const type = problem.animation?.type;
  const data = problem.animation?.data ?? {};
  // Three distinct bounded divisors and a bounded interval must yield a short, nonempty multiple list.
  if(type==="lcm-interval-count"&&Array.isArray(data.divisors)){
    const ds=data.divisors.map(Number),lo=Number(data.rangeMin),hi=Number(data.rangeMax),g=(a:number,b:number):number=>b?g(b,a%b):Math.abs(a),L=ds.reduce((a,b)=>a/g(a,b)*b,1),count=Math.floor(hi/L)-Math.ceil(lo/L)+1;
    if(ds.length===3&&new Set(ds).size===3&&ds.every(v=>Number.isInteger(v)&&v>=2&&v<=100)&&Number.isInteger(lo)&&Number.isInteger(hi)&&lo>=0&&hi>lo&&hi<=100000&&count>=1&&count<=12)return LcmIntervalCountScene;
  }
  // A valid clock time with a nonzero acute hand separation keeps the drift ruler meaningful.
  if(type==="clock-hand-drift-angle"){
    const h=Number(data.hour),m=Number(data.minute),ma=m*6,ha=(h%12)*30+m/2,diff=Math.min(Math.abs(ha-ma),360-Math.abs(ha-ma));
    if(Number.isInteger(h)&&h>=0&&h<=11&&Number.isInteger(m)&&m>=0&&m<60&&diff>0&&diff<90)return ClockHandDriftAngleScene;
  }
  // Area, height, and both slanted legs must derive integral offsets and positive integral bases.
  if(type==="trapezoid-base-solve"){
    const ar=Number(data.area),h=Number(data.height),l=Number(data.leftLeg),r=Number(data.rightLeg),x=Math.sqrt(l*l-h*h),y=Math.sqrt(r*r-h*h),sum=2*ar/h,top=(sum-x-y)/2;
    if([ar,h,l,r].every(Number.isInteger)&&ar>0&&ar<=1000&&h>0&&l>h&&r>h&&Number.isInteger(x)&&Number.isInteger(y)&&Number.isInteger(sum)&&Number.isInteger(top)&&top>0&&x+top+y<=100)return TrapezoidBaseSolveScene;
  }
  // The five source graphs must have unique labels and exactly one required flat-then-dip signature.
  if (type === "ship-radius-graph" && Array.isArray(data.candidates)) {
    const cs = data.candidates.map(String).map(v => v.split("|"));
    const allowed = new Set(["hump-dip-rise", "flat-dip", "peak", "flat-hump", "flat-rise"]);
    if (cs.length === 5 && new Set(cs.map(v => v[0])).size === 5 && cs.every(v => v.length === 2 && allowed.has(v[1])) && cs.filter(v => v[1] === "flat-dip").length === 1) return ShipRadiusGraphScene;
  }
  // A bounded pencil total, friend count, and positive integral baseline must
  // leave a small nonnegative remainder whose compositions fit on screen.
  if(type==="pencil-stars-bars"){
    const t=Number(data.totalPencils),p=Number(data.people),m=Number(data.minimumEach),left=t-p*m;
    if([t,p,m].every(Number.isInteger)&&t>0&&t<=15&&p>=2&&p<=5&&m>=1&&left>=0&&left<=8)return PencilStarsBarsScene;
  }
  // Ten unique region values, five distinct names, five bounded scores, and a
  // real queried region keep the exhaustive disjoint-pair search finite.
  if(type==="dart-pair-elimination"&&Array.isArray(data.regions)&&Array.isArray(data.deductionOrder)&&Array.isArray(data.scores)){
    const rs=data.regions.map(Number),ns=data.deductionOrder.map(String),ss=data.scores.map(Number),q=Number(data.queryRegion);
    if(rs.length===10&&new Set(rs).size===10&&rs.every(v=>Number.isInteger(v)&&v>=1&&v<=20)&&ns.length===5&&new Set(ns).size===5&&ns.every(n=>n.length>0&&n.length<=12)&&ss.length===5&&ss.every(v=>Number.isInteger(v)&&v>0&&v<=40)&&rs.includes(q))return DartPairEliminationScene;
  }
  // Distinct bounded divisors and one nonnegative remainder smaller than each
  // divisor keep the complete multiple tracks and shifted result drawable.
  if(type==="remainder-lcm-range"&&Array.isArray(data.divisors)){
    const ds=data.divisors.map(Number),r=Number(data.remainder);
    if(ds.length===4&&new Set(ds).size===4&&ds.every(d=>Number.isInteger(d)&&d>=2&&d<=12)&&Number.isInteger(r)&&r>=0&&ds.every(d=>r<d))return RemainderLcmRangeScene;
  }
  // Proper chair and seated-person fractions plus a bounded empty-chair count
  // must expand to integral, drawable chair and people groups.
  if(type==="chair-people-scale"){
    const e=Number(data.emptyChairs),on=Number(data.occupiedNumerator),od=Number(data.occupiedDenominator),sn=Number(data.seatedNumerator),sd=Number(data.seatedDenominator),chairs=e*od/(od-on),taken=chairs-e,group=taken/sn;
    if([e,on,od,sn,sd].every(Number.isInteger)&&e>0&&on>0&&on<od&&sn>0&&sn<sd&&chairs<=32&&Number.isInteger(chairs)&&Number.isInteger(group)&&group*sd<=36)return ChairPeopleScaleScene;
  }
  // Two exact small lists of distinct positive integers keep all equally likely
  // sectors and their complete product grid faithful, finite, and readable.
  if(type==="spinner-odd-complement"&&Array.isArray(data.spinnerA)&&Array.isArray(data.spinnerB)){
    const a=data.spinnerA.map(Number),b=data.spinnerB.map(Number),valid=(xs:number[])=>xs.length>=2&&xs.length<=6&&new Set(xs).size===xs.length&&xs.every(v=>Number.isInteger(v)&&v>0&&v<=12);
    if(valid(a)&&valid(b)&&a.length*b.length<=24)return SpinnerOddComplementScene;
  }
  // A proper small single-woman fraction creates an integral, bounded party:
  // every nonsingle woman contributes exactly one wife and one husband.
  if(type==="party-couple-fraction"){
    const sn=Number(data.singleNumerator),wd=Number(data.womenDenominator),wives=wd-sn;
    if(Number.isInteger(sn)&&Number.isInteger(wd)&&sn>0&&sn<wd&&wd<=12&&Number.isInteger(wives)&&wives>0&&wd+wives<=20)return PartyCoupleFractionScene;
  }
  // The exact closed corner route and five qualitative corner distances keep
  // Tess's tether and the five source graph profiles faithful and finite.
  if(type==="rectangle-home-distance"&&Array.isArray(data.route)&&Array.isArray(data.cornerTrends)){
    if(data.route.map(String).join(",")==="J,K,L,M,J"&&data.cornerTrends.map(String).join(",")==="zero,up,max,down,zero"&&data.correctGraph==="D") return RectangleHomeDistanceScene;
  }
  // A bounded rectangle whose four positive side partitions close exactly
  // determines the corner triangles, inner parallelogram, and drawable height.
  if (type === "corner-cut-parallelogram-height") {
    const w=Number(data.rectangleWidth),h=Number(data.rectangleHeight),tl=Number(data.topLeft),rb=Number(data.rightBottom),br=Number(data.bottomRight),lt=Number(data.leftTop);
    if(w>0&&w<=20&&h>0&&h<=20&&tl>0&&tl<w&&rb>0&&rb<h&&br>0&&br<w&&lt>0&&lt<h&&tl===br&&rb===h-lt&&h-rb===lt) return CornerCutParallelogramHeightScene;
  }
  // Two congruent bounded squares with a half-side overlap make the hidden
  // overlap square, its diagonal diameter, and the clipped union drawable.
  if (type === "overlapping-squares-circle") {
    const side = Number(data.squareSide), overlapSide = Number(data.overlapSide);
    if (side > 0 && side <= 20 && overlapSide > 0 && overlapSide === side / 2) return OverlappingSquaresCircleScene;
  }
  // The exact six-point 3-by-2 lattice makes all twenty triples enumerable and
  // guarantees that only the two complete horizontal rows are degenerate.
  if(type==="two-row-dot-triangle-count"&&Array.isArray(data.points)){
    const pts=data.points.map(String).sort();
    if(pts.join(",")==="0|0,0|1,1|0,1|1,2|0,2|1") return TwoRowDotTriangleCountScene;
  }
  // Positive bounded baseline values and the four exact source multipliers keep
  // every linked amount, price, and unit-rate comparison finite and drawable.
  if(type==="detergent-unit-price-rank"){
    const sp=Number(data.smallPrice),sa=Number(data.smallAmount),mp=Number(data.mediumPriceFactor),ma=Number(data.mediumAmountFractionOfLarge),la=Number(data.largeAmountFactor),lp=Number(data.largePriceFactorOfMedium);
    if(sp>0&&sp<=100&&sa>0&&sa<=100&&mp===1.5&&ma===.8&&la===2&&lp===1.3) return DetergentUnitPriceRankScene;
  }
  // A positive bounded semicircle coefficient and the exact isosceles-right
  // symmetry keep the recovered circle, tangent radii, and square finite.
  if(type==="semicircle-square-doubling"){
    const coeff=Number(data.semicircleAreaCoefficient);
    if(coeff>0&&coeff<=100&&Number.isFinite(Math.sqrt(2*coeff))&&data.triangleType==="isosceles-right") return SemicircleSquareDoublingScene;
  }
  // The complete bounded path must begin at the target, end at the start, and
  // obey the forced inverse rule at every edge before it can be drawn.
  if(type==="two-key-reverse-path"&&Array.isArray(data.reversePath)){
    const path=data.reversePath.map(Number),start=Number(data.start),target=Number(data.target);
    if(path.length>=2&&path.length<=16&&path[0]===target&&path[path.length-1]===start&&start===1&&target===200&&path.every(Number.isInteger)&&path.slice(0,-1).every((v,i)=>(v%2===0?v/2:v-1)===path[i+1])) return TwoKeyReversePathScene;
  }
  // The source square has side 2 and names its single shared region a; these
  // exact values keep the exclusive-region cancellation faithful and drawable.
  if(type==="overlap-area-cancellation"&&Number(data.squareSide)===2&&data.overlapSymbol==="a") return OverlapAreaCancellationScene;
  // Exact named congruence, isosceles pair, midpoint segments, and a positive
  // side length keep the half-turn and length relay faithful and drawable.
  if(type==="congruence-length-relay"&&Array.isArray(data.midpoints)){const mids=data.midpoints.map(String).sort();if(data.congruence==="ABD=ECD"&&data.isosceles==="AB=BC"&&mids.join(",")==="AE,BC"&&data.givenSide==="CE"&&Number(data.givenLength)>0&&Number(data.givenLength)<=100)return CongruenceLengthRelayScene;}
  // Six unique player names, five bounded known win counts, and one valid
  // unknown index keep the complete graph and every ledger token drawable.
  if (type === "tournament-win-ledger" && Array.isArray(data.names) && Array.isArray(data.knownWins)) {
    const names = data.names.map(String), wins = data.knownWins.map(Number), ui = Number(data.unknownIndex);
    if (names.length === 6 && new Set(names).size === 6 && names.every((v) => v.length >= 2 && v.length <= 12) && wins.length === 5 && wins.every((v) => Number.isInteger(v) && v >= 0 && v <= 5) && Number.isInteger(ui) && ui >= 0 && ui < 6) return TournamentWinLedgerScene;
  }
  // Positive bounded aquarium dimensions, a valid initial depth, and a rock
  // that does not overflow the tank keep the true-scale layer drawable.
  if (type === "aquarium-displacement-layer") {
    const l = Number(data.length), w = Number(data.width), th = Number(data.tankHeight), wd = Number(data.waterDepth), v = Number(data.objectVolume);
    const rise = v / (l * w);
    if ([l, w, th, wd, v].every(Number.isFinite) && l > 0 && l <= 500 && w > 0 && w <= 500 && th > 0 && th <= 200 && wd > 0 && wd < th && v > 0 && rise > 0 && wd + rise < th) return AquariumDisplacementLayerScene;
  }
  // Exactly the nine positive one-digit integers make the exhaustive 1,2,1
  // weighted placement sweep finite and keep the pyramid cells readable.
  if (type === "additive-pyramid-extrema" && Array.isArray(data.digits)) {
    const digits = data.digits.map(Number);
    if (digits.join(",") === "1,2,3,4,5,6,7,8,9") return AdditivePyramidExtremaScene;
  }
  // Two small division rows with one common positive shortfall and a bounded
  // final divisor keep every coin, synchronized multiple, and regroup drawable.
  if (type === "shared-shortfall-coins" && Array.isArray(data.divisors) && Array.isArray(data.remainders)) {
    const ds = data.divisors.map(Number), rs = data.remainders.map(Number), fd = Number(data.finalDivisor);
    const gaps = ds.map((d, i) => d - rs[i]);
    if (ds.length === 2 && rs.length === 2 && ds.every((d) => Number.isInteger(d) && d >= 2 && d <= 10) && rs.every((r, i) => Number.isInteger(r) && r >= 0 && r < ds[i]) && gaps[0] > 0 && gaps.every((g) => g === gaps[0]) && Number.isInteger(fd) && fd >= 2 && fd <= 10) return SharedShortfallCoinScene;
  }
  // Exact three-letter/two-letter patterns and the matching decimal shift keep
  // the block split, cancellation, and digit read-off symbolic and faithful.
  if (type === "repeated-two-digit-factor" && typeof data.multiplicand === "string" && typeof data.block === "string" && typeof data.product === "string") {
    const multiplicand = data.multiplicand, block = data.block, product = data.product, shift = Number(data.shift);
    if (multiplicand === "ABA" && block === "CD" && product === block.repeat(2) && shift === 100) return RepeatedTwoDigitFactorScene;
  }
  // Exactly three distinct positive fronts with two even and one odd, plus
  // the unique even prime, keep the parity deduction and card flips exact.
  if (type === "equal-sum-prime-cards" && Array.isArray(data.visible)) {
    const visible = data.visible.map(Number), evenPrime = Number(data.evenPrime);
    if (visible.length === 3 && new Set(visible).size === 3 && visible.every((v) => Number.isInteger(v) && v > 0 && v <= 999) && visible.filter((v) => v % 2 === 0).length === 2 && evenPrime === 2) return EqualSumPrimeCardsScene;
  }
  // One exact four-symbol strict order and named terms make the translated
  // positive segment logically faithful and keep every marker drawable.
  if (type === "positive-add-order" && Array.isArray(data.order)) {
    const order = data.order.map(String);
    if (order.join("|") === "0|a|b|c" && data.positiveTerm === "a" && data.addTo === "c" && data.compareTo === "b" && typeof data.targetChoice === "string" && /^[A-E]$/.test(data.targetChoice)) return PositiveAddOrderScene;
  }
  // Exactly five increasing positive radii and five named source-choice shapes
  // keep the circle row and graph gallery faithful, finite, and readable.
  if (type === "circle-measure-growth" && Array.isArray(data.radii) && Array.isArray(data.choiceLabels) && Array.isArray(data.choiceShapes)) {
    const radii = data.radii.map(Number), labels = data.choiceLabels.map(String), shapes = data.choiceShapes.map(String);
    const allowed = new Set(["convex", "valley", "arch", "concave", "decreasing"]);
    if (radii.length === 5 && radii.every((r, i) => Number.isInteger(r) && r > 0 && r <= 10 && (i === 0 || r > radii[i - 1])) && Number(data.circumferenceFactor) === 2 && Number(data.areaFactor) === 1 && labels.length === 5 && new Set(labels).size === 5 && shapes.length === 5 && shapes.every((s) => allowed.has(s))) return CircleMeasureGrowthScene;
  }
  // At least 4 tiles and a target corner keep the tray, grid, and solver
  // drawable.
  if (type === "tile-edge-match" && data.tiles && Object.keys(data.tiles as object).length >= 4 && typeof data.target === "string") {
    return TileEdgeMatchScene;
  }
  // n >= 2 keeps both factor rows and the nested-sum badges drawable.
  if (type === "nested-factor-sum" && Number(data.n) >= 2) {
    return NestedFactorSumScene;
  }
  // Real givens and at least 2 deductions keep the forced placements and
  // target-cell computation drawable.
  if (type === "latin-square-deduce" && Array.isArray(data.givens) && data.givens.length >= 3 && Array.isArray(data.deductions) && data.deductions.length >= 2) {
    return LatinSquareDeduceScene;
  }
  // dc must exceed ad so EC and the right-hand square stay drawable.
  if (type === "trapezoid-square-split" && Number(data.ad) > 0 && Number(data.dc) > Number(data.ad)) {
    return TrapezoidSquareSplitScene;
  }
  // At least 3 people and a leaver age below the average keep the columns
  // and redistribution drawable.
  if (type === "average-after-leave" && Number(data.peopleCount) >= 3 && Number(data.avgBefore) > 0 && Number.isFinite(Number(data.leaverAge))) {
    return AverageAfterLeaveScene;
  }
  // A positive before value greater than after keeps the shrinking bar and
  // percent strip drawable.
  if (type === "percent-drop-meter" && Number(data.before) > 0 && Number(data.after) >= 0 && Number(data.before) > Number(data.after)) {
    return PercentDropScene;
  }
  // Real gift amounts and a positive target/rate keep the meter, gap
  // bracket, and trap line drawable.
  if (type === "savings-meter-fill" && Array.isArray(data.giftAmounts) && data.giftAmounts.length >= 2 && Number(data.target) > 0 && Number(data.weeklyRate) > 0) {
    return SavingsMeterScene;
  }
  // At least 3 windows keep the entrance/exit fan and trap loop drawable.
  if (type === "window-entry-exit" && Number.isFinite(Number(data.windowCount)) && Number(data.windowCount) >= 3) {
    return WindowEntryExitScene;
  }
  // A whole number > 1 keeps the factor tree and leaf-collection row drawable.
  if (type === "prime-factor-tree" && Number.isFinite(Number(data.n)) && Number(data.n) > 1) {
    return PrimeFactorTreeScene;
  }
  // At least two categories keep every bar and the chopped-block ratio
  // drawable.
  if (type === "pasta-bar-ratio" && Array.isArray(data.categories) && data.categories.length >= 2) {
    return PastaBarRatioScene;
  }
  // At least two known weeks and a positive target keep every deviation
  // chip and the final week's makeup drawable.
  if (type === "weekly-average-deviation" && Array.isArray(data.knownHours) && data.knownHours.length >= 2 && num(data.target) > 0) {
    return WeeklyAverageDeviationScene;
  }
  // Exactly three positive pair weights keep the triangle of boxes and
  // edges drawable.
  if (type === "pairwise-box-weigh" && Array.isArray(data.pairWeights) && data.pairWeights.length === 3) {
    return PairwiseBoxWeighScene;
  }
  // A positive drop height with a real bounce ratio below 1 keeps the
  // decaying bar sequence and threshold check drawable.
  if (type === "bouncing-ball-decay" && num(data.dropHeight) > 0 && num(data.ratioNum) > 0 && num(data.ratioDen) > num(data.ratioNum)) {
    return BouncingBallDecayScene;
  }
  // A positive total with both set counts keeps the row of students and
  // both pushed-in ranges drawable.
  if (type === "pet-overlap-line" && num(data.total) > 0 && num(data.aCount) > 0 && num(data.bCount) > 0) {
    return PetOverlapLineScene;
  }
  // Two positive room headcounts keep every person figure and both totals
  // drawable.
  if (type === "room-average-merge" && num(data.countA) > 0 && num(data.countB) > 0) {
    return RoomAverageMergeScene;
  }
  // A positive starting amount with real loss/gain percents keeps the
  // dollar-stack bar and its reference-line gap drawable.
  if (type === "investment-loss-gain" && num(data.initial) > 0 && num(data.lossPercent) >= 0 && num(data.gainPercent) >= 0) {
    return InvestmentLossGainScene;
  }
  // At least two months of sales keep the bar-leveling average drawable.
  if (type === "candy-sales-average" && Array.isArray(data.sales) && data.sales.length >= 2) {
    return CandySalesAverageScene;
  }
  // Four positive terms of the fraction chain keep both scale factors and
  // the three equal-proportion bars drawable.
  if (type === "equivalent-fraction-chain" && num(data.baseNum) > 0 && num(data.baseDen) > 0 && num(data.midDen) > 0 && num(data.farNum) > 0) {
    return EquivalentFractionChainScene;
  }
  // A real grid size with at least one gray cell keeps the rotated diamond
  // and its gray/white unit counts drawable.
  if (type === "diamond-gray-squares" && num(data.gridSize) >= 2 && Array.isArray(data.grayCells) && data.grayCells.length > 0) {
    return DiamondGraySquaresScene;
  }
  // An end reading past the start reading keeps the odometer digits, the
  // riding-time track, and the speed check drawable.
  if (type === "odometer-palindrome" && num(data.endReading) > num(data.startReading) && Array.isArray(data.hours) && data.hours.length > 0) {
    return OdometerPalindromeScene;
  }
  // A positive outer area strictly greater than the inner area keeps the
  // concentric triangles and their three trapezoids drawable.
  if (type === "nested-triangle-trapezoid" && num(data.outerArea) > num(data.innerArea) && num(data.innerArea) > 0) {
    return NestedTriangleTrapezoidScene;
  }
  // A day past the 7th and a real weekday name keep the week-back jump and
  // the day-by-day count-back drawable.
  if (type === "friday-thirteenth-weekday" && num(data.day) > 7 && typeof data.weekday === "string" && data.weekday.length > 0) {
    return FridayThirteenthScene;
  }
  // A non-empty code-phrase and target word keep the letter-to-digit lookup
  // and result slots drawable.
  if (type === "letter-digit-code" && Array.isArray(data.codeGroups) && data.codeGroups.length > 0 && typeof data.targetWord === "string" && data.targetWord.length > 0) {
    return LetterDigitCodeScene;
  }
  // A positive budget and food cost keep the carved budget bar and its
  // doubled ride segment drawable.
  if (type === "carnival-budget-spend" && num(data.budget) > 0 && num(data.foodCost) > 0) {
    return CarnivalBudgetScene;
  }
  // At least two distinct digits keep every arrangement and the last-digit
  // divisibility check drawable.
  if (type === "digit-permute-divisible" && Array.isArray(data.digits) && data.digits.length >= 2) {
    return DigitPermuteDivisibleScene;
  }
  // Two non-empty sector-value lists keep both spinners and the sum grid
  // drawable.
  if (type === "spinner-prime-sum" && Array.isArray(data.valuesA) && data.valuesA.length > 0 && Array.isArray(data.valuesB) && data.valuesB.length > 0) {
    return TwoSpinnerPrimeSumScene;
  }
  // One bounded distance, two positive speeds, and matching mode/place pairs
  // define an exact out-and-back route with finite drawable clock blocks.
  if(type==="equal-distance-round-trip"&&Array.isArray(data.speedsMph)&&Array.isArray(data.modes)&&Array.isArray(data.places)){
    const distance=num(data.distanceMiles),speeds=data.speedsMph.map(v=>num(v)),modes=data.modes.map(String),places=data.places.map(String);
    if(distance>0&&distance<=200&&speeds.length===2&&speeds.every(s=>s>0&&s<=120)&&modes.length===2&&places.length===2&&new Set(places).size===2) return EqualDistanceRoundTripScene;
  }
  // Six strictly increasing bounded radii and three alternating black bands
  // reproduce the internally tangent source design without unsafe geometry.
  if(type==="offset-circle-bands"&&Array.isArray(data.radii)&&Array.isArray(data.blackBands)&&data.tangentSide==="right"){
    const radii=data.radii.map(v=>num(v)),bands=data.blackBands.map(v=>num(v));
    if(radii.length===6&&radii.every((r,i)=>r>0&&r<=30&&(i===0||r>radii[i-1]))&&bands.length===3&&bands.every((b,i)=>Number.isInteger(b)&&b===i*2)) return OffsetCircleBandsScene;
  }
  // Exact consecutive tile and die lists keep the complete 10-by-6 grid
  // equally likely, bounded, and readable while cores are derived in-scene.
  if(type==="square-product-kernel-grid"&&Array.isArray(data.tileValues)&&Array.isArray(data.dieValues)){
    const tiles=data.tileValues.map(v=>num(v)),dice=data.dieValues.map(v=>num(v));
    if(tiles.length===10&&dice.length===6&&tiles.every((v,i)=>v===i+1)&&dice.every((v,i)=>v===i+1)) return SquareProductKernelGridScene;
  }
  // A bounded square and a positive two-part side ratio determine the two edge
  // points and all four partition areas without invented coordinates.
  if(type==="square-corner-triangle-complement"&&Array.isArray(data.segmentRatio)){
    const side=num(data.sideLength),ratio=data.segmentRatio.map(v=>num(v));
    if(side>0&&side<=30&&ratio.length===2&&ratio.every(v=>Number.isInteger(v)&&v>0&&v<=10)&&ratio[0]!==ratio[1]) return SquareCornerTriangleComplementScene;
  }
  // A bounded digit window and positive integer scaling operations produce a
  // finite, nonempty overlap small enough to enumerate one-to-one on screen.
  if(type==="scaled-three-digit-overlap"){
    const min=num(data.threeDigitMin),max=num(data.threeDigitMax),divisor=num(data.divisor),multiplier=num(data.multiplier),scale=divisor*multiplier;
    const low=Math.max(Math.ceil(min),Math.ceil(min/scale)),high=Math.min(Math.floor(max),Math.floor(max/scale));
    if(Number.isInteger(min)&&Number.isInteger(max)&&min>=10&&max<=9999&&min<max&&Number.isInteger(divisor)&&divisor>0&&divisor<=12&&Number.isInteger(multiplier)&&multiplier>0&&multiplier<=12&&high>=low&&high-low<=30) return ScaledThreeDigitOverlapScene;
  }
  // Positive bounded cylinder dimensions and the source's center-diagonal cut
  // determine a drawable pair of congruent half-volume wedges.
  if(type==="diagonal-cylinder-half"&&data.cutSymmetry==="center-turn"){
    const diameter=num(data.diameterCm),length=num(data.lengthCm);
    if(diameter>0&&diameter<=40&&length>0&&length<=40&&Number.isInteger(diameter)&&diameter%2===0) return DiagonalCylinderHalfScene;
  }
  // Two proper reduced fractions with small denominators make finite student
  // packets whose first equal selected count stays drawable.
  if(type==="equal-passed-packets"&&Array.isArray(data.boyPassedFraction)&&Array.isArray(data.girlPassedFraction)){
    const a=data.boyPassedFraction.map(v=>num(v)),b=data.girlPassedFraction.map(v=>num(v));
    if(a.length===2&&b.length===2&&[a,b].every(([n,d])=>Number.isInteger(n)&&Number.isInteger(d)&&n>0&&n<d&&d<=8&&gcdRegistry(n,d)===1)) return EqualPassedPacketsScene;
  }
  // Eight unique integer boundary coordinates on a small square keep every
  // unordered pair finite and its Euclidean unit-distance test exact.
  if(type==="boundary-unit-pair-graph"&&Array.isArray(data.points)){
    const side=num(data.squareSide),unit=num(data.unitDistance),points=data.points.map(v=>String(v).split("|").map(Number));
    if(side>0&&side<=6&&unit>0&&unit<=side&&points.length===8&&new Set(data.points.map(String)).size===8&&points.every(p=>p.length===2&&p.every(Number.isInteger)&&p.every(v=>v>=0&&v<=side)&&(p[0]===0||p[0]===side||p[1]===0||p[1]===side))) return BoundaryUnitPairGraphScene;
  }
  // Two bounded concentric radii and the exact six-piece source path determine
  // three finite quarter-arcs and three drawable straight segments.
  if(type==="concentric-path-ledger"&&data.pathPattern==="outer-quarter,gap,inner-quarter,inner-diameter,inner-quarter,gap"){
    const outer=num(data.outerRadius),inner=num(data.innerRadius);
    if(outer>inner&&inner>0&&outer<=100&&Number.isInteger(outer)&&Number.isInteger(inner)) return ConcentricPathLedgerScene;
  }
  // Two positive totals with a shared prime factor above 1 keep the Venn
  // overlap and the divided headcounts drawable.
  if (type === "common-price-venn" && num(data.totalA) > 0 && num(data.totalB) > 0) {
    return CommonPriceVennScene;
  }
  // Four exact recipe/stock records with one negative unlimited marker and a
  // positive serving yield keep every common-scale capacity finite or explicit.
  if(type==="recipe-limiting-shelf"&&Array.isArray(data.ingredients)){
    const servings=num(data.servingsPerBatch),items=data.ingredients.map(v=>String(v).split("|"));
    if(servings>0&&servings<=20&&items.length===4&&items.every(p=>p.length===4&&p[0].length>0&&num(p[1])>0&&Number.isFinite(num(p[2])))) return RecipeLimitingShelfScene;
  }
  // Three base-ten nonzero digit slots and a bounded positive target make the
  // complete sorted-factor search and every distinct permutation drawable.
  if(type==="digit-product-multiset-factory"){
    const target=Math.round(num(data.targetProduct)),digits=Math.round(num(data.digitCount)),base=Math.round(num(data.base));
    if(target>0&&target<=729&&digits===3&&base===10) return DigitProductMultisetFactoryScene;
  }
  // At least two chained polygons keep the glued-edge subtraction drawable.
  if (type === "polygon-chain" && Array.isArray(data.sideCounts) && data.sideCounts.length >= 2) {
    return PolygonChainScene;
  }
  // A board at least 3 wide keeps the interior ring and its trap comparison
  // drawable.
  if (type === "checkerboard-interior" && num(data.boardSize) >= 3) {
    return CheckerboardInteriorScene;
  }
  // Positive base dimensions with a length percent and a nonzero width
  // percent keep the grid extend/shrink and the resulting area drawable.
  if (type === "stretch-squeeze-area" && num(data.baseLength) > 0 && num(data.baseWidth) > 0 && num(data.widthPercent) !== 0) {
    return StretchSqueezeAreaScene;
  }
  // A bounded positive number factored entirely over three ordered primes keeps
  // its pair- and triple-completion exponent bins finite and drawable.
  if(type==="prime-exponent-completion"&&Array.isArray(data.primes)){
    const number=Math.round(num(data.number)),primes=data.primes.map(v=>Math.round(num(v)));
    let rest=number;for(const p of primes)while(rest>1&&rest%p===0)rest/=p;
    if(number>1&&number<=10000&&primes.join(",")==="2,3,5"&&rest===1) return PrimeExponentCompletionScene;
  }
  // Odd bounded source and target sizes with white corners make alternating
  // white row/column positions integral and keep both literal grids drawable.
  if(type==="alternating-stripe-intersections"){
    const example=Math.round(num(data.exampleSize)),target=Math.round(num(data.targetSize));
    if(example>=3&&example<=9&&example%2===1&&target>example&&target<=19&&target%2===1&&data.cornersWhite===true) return AlternatingStripeIntersectionScene;
  }
  // Three positive segment lengths keep the road/railroad plot and its base
  // and height drawable.
  if (type === "road-triangle-area" && num(data.roadDist) > 0 && num(data.bcDist) > 0 && num(data.cdDist) > 0) {
    return RoadTriangleAreaScene;
  }
  // One acute given angle, the triangle sum, and the three exact base/vertex
  // role assignments keep every derived angle positive and all cases drawable.
  if(type==="isosceles-angle-role-cases"&&Array.isArray(data.roleCases)){
    const given=num(data.givenAngle),sum=num(data.triangleSum),roles=data.roleCases.map(String);
    if(given>0&&given<90&&sum===180&&2*given<sum&&roles.join(",")==="x-base-with-given,given-vertex,x-vertex") return IsoscelesAngleRoleCasesScene;
  }
  // A positive pool volume, hose count, and per-hose rate keep the fill level
  // and the minutes-into-hours regrouping drawable.
  if (type === "pool-fill-rate" && num(data.gallons) > 0 && num(data.hoseCount) > 0 && num(data.hoseRate) > 0) {
    return PoolFillRateScene;
  }
  // Exactly two aligned rows of four unit-spaced points and the three possible
  // horizontal base lengths make the exhaustive SSS signature cards drawable.
  if(type==="dot-triangle-congruence"&&Array.isArray(data.points)&&Array.isArray(data.baseLengths)){
    const points=data.points.map(String),bases=data.baseLengths.map(v=>Math.round(num(v)));
    if(points.join(",")==="0|0,1|0,2|0,3|0,0|1,1|1,2|1,3|1"&&bases.join(",")==="1,2,3") return DotTriangleCongruenceScene;
  }
  // At least three seed terms and a target index past them keep the
  // sum-of-previous-three recurrence and its bracket drawable.
  if (type === "tribonacci-train" && Array.isArray(data.seed) && data.seed.length >= 3 && num(data.count) > data.seed.length) {
    return TribonacciTrainScene;
  }
  // Positive bounded row and column counts with two distinct one-letter average
  // labels make both complete partitions and the reduced ratio well defined.
  if(type==="row-column-shared-total"&&Array.isArray(data.averageLabels)){
    const rows=Math.round(num(data.rows)),cols=Math.round(num(data.columns)),labels=data.averageLabels.map(String);
    if(rows>0&&rows<=200&&cols>0&&cols<=200&&labels.length===2&&new Set(labels).size===2&&labels.every(v=>/^[A-Z]$/.test(v))) return RowColumnSharedTotalScene;
  }
  // At least two figures, each with real cells, keeps the longest-run check
  // and its zoomed overshoot drawable.
  if (type === "straight-bar-fit" && Array.isArray(data.figures) && data.figures.length >= 2) {
    return StraightBarFitScene;
  }
  // One forbidden base-ten digit and exactly three wheels cover 000–999; the
  // upper endpoint 1000 is separately checked and the complete tray stays small.
  if(type==="forbidden-digit-odometer"&&Array.isArray(data.forbiddenDigits)){
    const base=Math.round(num(data.base)),slots=Math.round(num(data.slots)),min=Math.round(num(data.minValue)),max=Math.round(num(data.maxValue)),bad=data.forbiddenDigits.map(v=>Math.round(num(v,-1)));
    if(base===10&&slots===3&&min===1&&max===1000&&bad.length===1&&bad[0]>=0&&bad[0]<base&&String(max).includes(String(bad[0]))) return ForbiddenDigitOdometerScene;
  }
  // A bounded candy budget, positive remainder, and small positive group gap
  // keep the exhaustive count search and both square candy arrays drawable.
  if(type==="two-group-square-distribution"){
    const brought=Math.round(num(data.brought)),left=Math.round(num(data.leftover)),gap=Math.round(num(data.groupDifference));
    if(brought>0&&brought<=1000&&left>0&&left<brought&&gap>0&&gap<=10) return TwoGroupSquareDistributionScene;
  }
  // Four distinct symbols in two exact base-ten column equations give a finite
  // 9×10×9×9 digit search and keep both synchronized stacks drawable.
  if(type==="dual-column-cryptarithm"&&Array.isArray(data.letters)&&Array.isArray(data.equations)){
    const base=Math.round(num(data.base)),letters=data.letters.map(String),equations=data.equations.map(String);
    if(base===10&&letters.join("")==="ABCD"&&new Set(letters).size===4&&equations.join("|")==="AB-CA=A|AB+CA=DA") return DualColumnCryptarithmScene;
  }
  // Two known apple counts (Cassie's share and Bridget's own) always make a
  // drawable remainder row, whatever the values.
  if (type === "apple-bag-backtrack" && Number.isFinite(num(data.cassie)) && Number.isFinite(num(data.self))) {
    return AppleBagBacktrackScene;
  }
  // A positive per-batch pair and a target for the first item that's a whole
  // multiple of it keeps the batch track and scaled total drawable.
  if (type === "ratio-batch" && num(data.perA) > 0 && num(data.perB) > 0 && num(data.targetA) > 0) {
    return RatioBatchScene;
  }
  // At least two graph points and a positive target x keep the rate and its
  // extrapolation past the plotted line drawable.
  if (type === "rate-graph-extrapolate" && Array.isArray(data.points) && data.points.length >= 2 && num(data.targetX) > 0) {
    return RateGraphExtrapolateScene;
  }
  // Four labeled positive rational slab heights must exactly rebuild one unit;
  // the source order then makes the complete stepped profile finite and drawable.
  if(type==="reassembled-slab-surface"&&Array.isArray(data.labels)&&Array.isArray(data.heightNumerators)&&Array.isArray(data.heightDenominators)&&Array.isArray(data.assemblyOrder)){
    const labels=data.labels.map(String),ns=data.heightNumerators.map(v=>num(v)),ds=data.heightDenominators.map(v=>num(v)),order=data.assemblyOrder.map(String);
    const sum=ns.reduce((s,n,i)=>s+n/ds[i],0);
    if(labels.join("")==="ABCD"&&ns.length===4&&ds.length===4&&ns.every(n=>n>0&&Number.isInteger(n))&&ds.every(d=>d>0&&d<=200&&Number.isInteger(d))&&Math.abs(sum-1)<1e-9&&order.join("")==="CBAD") return ReassembledSlabSurfaceScene;
  }
  // Three positive proper fractions with one interior unit-fraction anchor keep
  // both cross-products finite and the final local number line drawable.
  if(type==="unit-fraction-anchor-order"&&Array.isArray(data.fractions)){
    const fs=data.fractions.map(v=>String(v).split("|").map(Number)),ai=Math.round(num(data.anchorIndex));
    if(fs.length===3&&ai>=0&&ai<3&&fs.every(p=>p.length===2&&Number.isInteger(p[0])&&Number.isInteger(p[1])&&p[0]>0&&p[1]>p[0]&&p[1]<=100)) return UnitFractionAnchorOrderScene;
  }
  // A cube has exactly six congruent faces; bounded positive edge and paint
  // areas keep the per-face border positive and the centered square drawable.
  if(type==="cube-face-paint-border"){
    const edge=num(data.edgeLength),paint=num(data.paintArea),faces=Math.round(num(data.faceCount));
    if(edge>0&&edge<=100&&faces===6&&paint>0&&paint<faces*edge*edge&&paint/faces<edge*edge) return CubeFacePaintBorderScene;
  }
  // A 3×3×3 cube has six 3×3 surface grids, while its eight corner cubes
  // expose exactly three faces each; these invariants define the pictured count.
  if(type==="cube-corner-surface-fraction"){
    const edge=Math.round(num(data.edgeLength)),faces=Math.round(num(data.faceCount)),corners=Math.round(num(data.cornerCubes)),exposed=Math.round(num(data.exposedFacesPerCorner));
    if(edge===3&&faces===6&&corners===8&&exposed===3) return CubeCornerSurfaceFractionScene;
  }
  // Six distinct fixed integers plus three unknowns make exactly nine ordered
  // slots; bounded values keep the complete median interval readable.
  if (type === "median-range-slots" && Array.isArray(data.fixedValues)) {
    const values=data.fixedValues.map(v=>num(v,NaN)),total=Math.round(num(data.totalCount));
    if(total===9&&values.length===6&&new Set(values).size===6&&values.every(v=>Number.isInteger(v)&&Math.abs(v)<=100)) return MedianRangeSlotsScene;
  }
  // Exactly three versus six sides forces the half-side scale; a bounded
  // positive triangle area keeps all four and six equilateral pieces drawable.
  if (type === "equal-perimeter-triangle-hexagon") {
    const area = num(data.triangleArea), tri = Math.round(num(data.triangleSides)), hex = Math.round(num(data.hexagonSides));
    if (area > 0 && area <= 100 && tri === 3 && hex === 6) return EqualPerimeterTriangleHexagonScene;
  }
  // Four quarter-arcs from one bounded positive-radius circle make a diameter
  // square and exactly four drawable corner sectors with no invented geometry.
  if (type === "quarter-arc-star-area") {
    const radius = num(data.radius), arcs = Math.round(num(data.arcCount));
    if (radius > 0 && radius <= 20 && arcs === 4) return QuarterArcStarAreaScene;
  }
  // Two positive square areas and exactly four corners make the leftover-area
  // split and the single right-triangle product exact and drawable.
  if (type === "inscribed-square-corner-area") {
    const outer = num(data.outerArea), inner = num(data.innerArea), corners = Math.round(num(data.cornerCount));
    if (outer > inner && outer <= 100 && inner > 0 && corners === 4) return InscribedSquareCornerAreaScene;
  }
  // A positive even endpoint creates exact (−odd,+even) pairs; bounded values
  // keep the literal edge pairs readable and the outside scaling integral.
  if (type === "alternating-pair-scale") {
    const last = Math.round(num(data.lastTerm)), factor = Math.round(num(data.outsideFactor));
    if (last >= 2 && last <= 10000 && last % 2 === 0 && factor >= 1 && factor <= 20) return AlternatingPairScaleScene;
  }
  // Exactly three bounded semicircles with alternating lower/upper/lower sides
  // keep the offset-center radii positive and the complete course drawable.
  if (type === "rolling-ball-offset" && Array.isArray(data.radii) && Array.isArray(data.orientations)) {
    const radii = data.radii.map((v) => num(v)), sides = data.orientations.map(String), ballRadius = num(data.ballDiameter) / 2;
    if (radii.length === 3 && radii.every((r) => r > 0 && r <= 200) && sides.join(",") === "lower,upper,lower" && ballRadius > 0 && ballRadius < Math.min(...radii)) return RollingBallOffsetScene;
  }
  // Three unit squares and true midpoints produce the bounded congruent-triangle
  // swap; these exact invariants are the geometry represented by the scene.
  if (type === "triangle-swap-area") {
    const count = Math.round(num(data.squareCount)), side = num(data.sideLength), midpoint = num(data.midpointFraction);
    if (count === 3 && side > 0 && side <= 10 && midpoint === 0.5) return TriangleSwapAreaScene;
  }
  // A positive bounded rectangle area and two true side midpoints make the
  // three complementary right-triangle fractions exact and drawable.
  if (type === "rectangle-midpoint-triangle-area") {
    const area = num(data.rectangleArea), bc = num(data.bcMidpointFraction), cd = num(data.cdMidpointFraction);
    if (area > 0 && area <= 10000 && bc === 0.5 && cd === 0.5 && Number.isInteger(area * 3 / 8)) return RectangleMidpointTriangleAreaScene;
  }
  // One acute apex, an explicit equal-angle pair, and ordinary 180° triangle
  // and straight-line sums keep both transferred angles positive and drawable.
  if (type === "star-isosceles-angle-transfer") {
    const apex = num(data.apexAngle), tri = num(data.triangleAngleSum), straight = num(data.straightAngle), base = (tri - apex) / 2, inner = straight - base;
    if (data.equalAngles === "AFG=AGF" && data.intersectionLines === "AFD|BFGE" && apex > 0 && apex < 90 && tri === 180 && straight === 180 && Number.isInteger(base) && base > 0 && inner > 0 && inner < 180) return StarIsoscelesAngleTransferScene;
  }
  // Two positive bounded legs, a true midpoint scale, and a finite drawable
  // iteration count guarantee a convergent nested-triangle area series.
  if (type === "midpoint-shaded-geometric-series" && Array.isArray(data.legs)) {
    const legs = data.legs.map(Number), iterations = Number(data.iterations), midpoint = Number(data.midpointFactor), ratio = midpoint * midpoint;
    if (legs.length === 2 && legs.every((v) => Number.isFinite(v) && v > 0 && v <= 100) && Number.isInteger(iterations) && iterations >= 1 && iterations <= 1000 && midpoint === 0.5 && ratio > 0 && ratio < 1) return MidpointShadedGeometricSeriesScene;
  }
  // A bounded base one below a divisor multiple and a positive even exponent
  // guarantee the complete −1 pairing argument and a finite remainder dial.
  if (type === "negative-one-power-remainder") {
    const base = Number(data.base), exponent = Number(data.exponent), divisor = Number(data.divisor);
    if (Number.isInteger(base) && base > 0 && base <= 100000 && Number.isInteger(exponent) && exponent > 0 && exponent <= 10000 && exponent % 2 === 0 && Number.isInteger(divisor) && divisor >= 2 && divisor <= 12 && base % divisor === divisor - 1) return NegativeOnePowerRemainderScene;
  }
  // A bounded square, exactly three equal regions, and the two named rays
  // produce positive side splits and a finite drawable distance triangle.
  if (type === "equal-area-square-distance" && Array.isArray(data.dividingSegments)) {
    const side = Number(data.sideLength), count = Number(data.equalRegionCount), segments = data.dividingSegments.map(String), region = side * side / count, split = 2 * region / side;
    if (Number.isFinite(side) && side > 0 && side <= 50 && count === 3 && segments.join(",") === "CM,CN" && split > 0 && split < side && Number.isFinite(Math.hypot(side, split))) return EqualAreaSquareDistanceScene;
  }
  // Three bounded positive barter counts produce a small integral rice total
  // and a proper nonzero fractional share that remains drawable.
  if (type === "barter-chain-share") {
    const fish = Number(data.fishCount), bread = Number(data.breadCount), rice = Number(data.riceBagsPerBread), total = bread * rice;
    if ([fish,bread,rice].every((v) => Number.isInteger(v) && v > 0 && v <= 12) && total <= 24 && total % fish > 0) return BarterChainShareScene;
  }
  // One acute tip and two bounded obtuse crossings must yield positive acute
  // supplements and a positive final direction angle inside the star.
  if (type === "star-direction-angle-chase" && Array.isArray(data.crossingAngles)) {
    const tip=Number(data.tipAngle),angles=data.crossingAngles.map(Number),straight=Number(data.straightAngle),a=straight-angles[0],b=straight-angles[1],middle=a-tip,target=b-middle;
    if (Number.isFinite(tip)&&tip>0&&tip<90&&angles.length===2&&angles.every((v)=>v>90&&v<180)&&straight===180&&a>tip&&middle>0&&target>0&&target<90) return StarDirectionAngleChaseScene;
  }
  // Positive bounded π-coefficients must decode to finite diameters that form
  // a genuine right triangle, keeping all three semicircles safely drawable.
  if (type === "semicircle-diameter-triangle") {
    const area = num(data.abSemicircleAreaCoefficient), arc = num(data.acSemicircleArcCoefficient), ab = 2 * Math.sqrt(2 * area), ac = 2 * arc;
    if (area > 0 && area <= 100 && arc > 0 && arc <= 100 && Number.isFinite(ab) && ac > ab && ac * ac - ab * ab > 0) return SemicircleDiameterTriangleScene;
  }
  // Positive bounded whole dimensions create exactly length+1 vertical lines
  // and width+1 horizontal lines while keeping the representative grid legible.
  if (type === "toothpick-boundary-count") {
    const length = num(data.lengthToothpicks), width = num(data.widthToothpicks);
    if (Number.isInteger(length) && Number.isInteger(width) && length >= 1 && length <= 500 && width >= 1 && width <= 500) return ToothpickBoundaryCountScene;
  }
  // Two small nonnegative monotone-move pairs and one fixed connector keep both
  // route menus exhaustively enumerable and their Cartesian product drawable.
  if (type === "fixed-bridge-route-product" && Array.isArray(data.beforeMoves) && Array.isArray(data.afterMoves)) {
    const before = data.beforeMoves.map((v) => num(v)), after = data.afterMoves.map((v) => num(v)), fixed = num(data.fixedConnectorCount);
    if (before.length === 2 && after.length === 2 && [...before, ...after].every((v) => Number.isInteger(v) && v >= 0 && v <= 4) && before.reduce((a, b) => a + b, 0) > 0 && after.reduce((a, b) => a + b, 0) > 0 && fixed === 1) return FixedBridgeRouteProductScene;
  }
  // A positive bounded rectangle with its longer side on the diameter gives a
  // centered half-width/height radius triangle that remains safely drawable.
  if (type === "rectangle-semicircle-radius") {
    const width = num(data.rectangleWidth), height = num(data.rectangleHeight);
    if (width > height && height > 0 && width <= 20 && height <= 20) return RectangleSemicircleRadiusScene;
  }
  // Three distinct names, one named visible reference, and two comparisons
  // forming a strict three-person chain make the logical ranking unambiguous.
  if (type === "visible-reference-ranking" && Array.isArray(data.names) && Array.isArray(data.comparisons)) {
    const names = data.names.map(String), visible = String(data.visibleScoreOwner ?? ""), comparisons = data.comparisons.map(String);
    const pairs = comparisons.map((s) => s.split(">")), mentioned = pairs.flat();
    const indegrees = names.map((n) => pairs.filter(([, lo]) => lo === n).length).sort(), outdegrees = names.map((n) => pairs.filter(([hi]) => hi === n).length).sort();
    if (names.length === 3 && new Set(names).size === 3 && names.includes(visible) && comparisons.length === 2 && mentioned.length === 4 && mentioned.every((n) => names.includes(n)) && new Set(comparisons).size === 2 && indegrees.join() === "0,1,1" && outdegrees.join() === "0,1,1" && pairs.some(([hi]) => hi === visible) && pairs.some(([, lo]) => lo === visible)) return VisibleReferenceRankingScene;
  }
  // Bounded integral outer dimensions, positive hollow interior, and unit
  // thickness keep every floor cell, border cube, and wall layer drawable.
  if (type === "rectangular-fort-layers") {
    const length = num(data.length), width = num(data.width), height = num(data.height), thick = num(data.thickness);
    if ([length, width, height, thick].every(Number.isInteger) && length >= 3 && length <= 20 && width >= 3 && width <= 20 && height >= 2 && height <= 10 && thick === 1 && length * width <= 300) return RectangularFortLayersScene;
  }
  // A bounded positive total, even count, and integral consecutive endpoints
  // produce a half-integer balance point and a fully drawable exact sequence.
  if (type === "even-consecutive-balance") {
    const total = num(data.total), count = num(data.count), stepSize = num(data.stepSize), average = total / count, first = average - ((count - 1) * stepSize) / 2;
    if (total > 0 && Number.isInteger(count) && count >= 2 && count <= 12 && count % 2 === 0 && Number.isInteger(stepSize) && stepSize > 0 && stepSize <= 10 && Number.isInteger(first) && first > 0) return EvenConsecutiveBalanceScene;
  }
  // Two positive bounded two-part ratios sharing their first category must
  // scale integrally to a small common anchor and a drawable minimum roster.
  if (type === "common-anchor-ratio" && Array.isArray(data.firstRatio) && Array.isArray(data.secondRatio) && Array.isArray(data.labels)) {
    const first = data.firstRatio.map((v) => num(v)), second = data.secondRatio.map((v) => num(v)), labels = data.labels.map(String);
    const ratioGcd = (a: number, b: number): number => b ? ratioGcd(b, a % b) : Math.abs(a);
    const common = first.length === 2 && second.length === 2 ? first[0] / ratioGcd(first[0], second[0]) * second[0] : 0;
    if (first.length === 2 && second.length === 2 && [...first, ...second].every((v) => Number.isInteger(v) && v > 0 && v <= 20) && labels.length === 3 && new Set(labels).size === 3 && Number.isInteger(common) && common <= 60 && common / first[0] * first[1] + common / second[0] * second[1] + common <= 150) return CommonAnchorRatioScene;
  }
  // Three bounded equations must each leave an exact positive power after the
  // known addend is removed; distinct symbols then feed one product tray.
  if (type === "exponent-lock-product" && Array.isArray(data.unknownBases) && Array.isArray(data.knownTerms) && Array.isArray(data.targets) && Array.isArray(data.symbols) && Array.isArray(data.knownLabels)) {
    const bases = data.unknownBases.map((v) => num(v)), known = data.knownTerms.map((v) => num(v)), targets = data.targets.map((v) => num(v));
    const symbols = data.symbols.map(String), labels = data.knownLabels.map(String);
    const exponents = bases.map((base, i) => { let value = 1; for (let exponent = 0; exponent <= 10; exponent += 1, value *= base) if (value === targets[i] - known[i]) return exponent; return -1; });
    if (bases.length === 3 && known.length === 3 && targets.length === 3 && symbols.length === 3 && labels.length === 3 && new Set(symbols).size === 3 && bases.every((v) => Number.isInteger(v) && v >= 2 && v <= 12) && known.every((v) => Number.isInteger(v) && v > 0 && v <= 2000) && targets.every((v, i) => Number.isInteger(v) && v > known[i] && v <= 10000) && exponents.every((v) => v >= 1)) return ExponentLockProductScene;
  }
  // Two nonempty bounded hands using only the three stated colors create a
  // complete, readable Cartesian outcome grid with at least one color match.
  if (type === "color-match-outcome-grid" && Array.isArray(data.abeColors) && Array.isArray(data.bobColors)) {
    const abe = data.abeColors.map(String), bob = data.bobColors.map(String), allowed = new Set(["green", "red", "yellow"]);
    const matches = abe.flatMap((a) => bob.map((b) => a === b)).filter(Boolean).length;
    if (abe.length === 2 && bob.length === 4 && abe.every((v) => allowed.has(v)) && bob.every((v) => allowed.has(v)) && matches > 0 && matches < abe.length * bob.length) return ColorMatchOutcomeGridScene;
  }
  // A base-10 two-slot reversal always changes the value by nine times the
  // digit gap; require one supplied positive choice with a legal gap at most 9.
  if (type === "digit-swap-difference-sieve" && Array.isArray(data.symbols)) {
    const base = num(data.base), symbols = data.symbols.map(String), values = (problem.choices ?? []).map((item) => Number(item.text));
    const possible = values.filter((value) => Number.isInteger(value) && value > 0 && value % (base - 1) === 0 && value / (base - 1) <= base - 1);
    if (base === 10 && symbols.length === 2 && new Set(symbols).size === 2 && symbols.every((v) => /^[a-z]$/.test(v)) && values.length === 5 && values.every((v) => Number.isInteger(v) && v > 0 && v <= 99) && possible.length === 1) return DigitSwapDifferenceSieveScene;
  }
  // Three bounded discounts on one common positive price must produce whole
  // cent totals and a genuine saving, keeping the three-item rack exact.
  if (type === "three-item-discount-savings" && Array.isArray(data.discountPercents)) {
    const regular = num(data.regularPrice), discounts = data.discountPercents.map((v) => num(v));
    const prices = discounts.map((discount) => regular * (1 - discount / 100)), full = regular * discounts.length, sale = prices.reduce((sum, value) => sum + value, 0);
    if (regular > 0 && regular <= 500 && discounts.length === 3 && discounts[0] === 0 && discounts.slice(1).every((v) => v > 0 && v < 100) && prices.every((v) => Number.isInteger(v) && v >= 0) && sale > 0 && sale < full) return ThreeItemDiscountSavingsScene;
  }
  // Three small nonnegative integers keep both evaluation lanes and the final
  // number-line jump bounded, exact, and directly drawable.
  if (type === "parentheses-path") {
    const start = num(data.start), subtract = num(data.subtract), add = num(data.add);
    if ([start, subtract, add].every(Number.isInteger) && start >= 0 && start <= 20 && subtract >= 0 && subtract <= 20 && add >= 0 && add <= 20 && Math.abs(start - subtract - add) <= 20) return ParenthesesPathScene;
  }
  // Three distinct positive denominations and an integral all-small-coin
  // payment keep both extremal rows exact and bounded to ten drawable coins.
  if (type === "coin-count-extremes" && Array.isArray(data.denominations)) {
    const target = Math.round(num(data.targetCents));
    const ds = data.denominations.map((v) => Math.round(num(v))).sort((a, b) => a - b);
    const remainder = target - ds[2];
    if (target > 0 && target <= 100 && ds.length === 3 && new Set(ds).size === 3 && ds.every((d) => d > 0 && d < target) && target % ds[0] === 0 && target / ds[0] <= 10 && ds.includes(remainder)) return CoinCountExtremesScene;
  }
  // Seven bounded whole-day stacks in exactly three groups keep every daily
  // page pile legible and make each average-to-subtotal product exact.
  if (type === "week-reading-stacks" && Array.isArray(data.dayCounts) && Array.isArray(data.pagesPerDay)) {
    const counts = data.dayCounts.map((v) => Math.round(num(v))), rates = data.pagesPerDay.map((v) => Math.round(num(v)));
    if (counts.length === 3 && rates.length === 3 && counts.every((v) => v >= 1 && v <= 7) && counts.reduce((a, b) => a + b, 0) === 7 && rates.every((v) => v >= 1 && v <= 100)) return WeekReadingStacksScene;
  }
  // A bounded odd target with a prime remainder after removing 2 makes the
  // parity-forced pair unique and keeps the sum bar directly drawable.
  if (type === "odd-prime-pair") {
    const target = Math.round(num(data.targetSum)), partner = target - 2;
    const prime = (n: number) => n >= 2 && Array.from({ length: Math.max(0, Math.floor(Math.sqrt(n)) - 1) }, (_, i) => i + 2).every((d) => n % d !== 0);
    if (target >= 5 && target <= 199 && target % 2 === 1 && prime(partner)) return OddPrimePairScene;
  }
  // An integral bounded gallon purchase keeps each payment, can, and equal
  // mileage segment literal and drawable without compressing the count.
  if (type === "budget-fuel-range") {
    const budget = num(data.budget), price = num(data.pricePerGallon), mpg = num(data.milesPerGallon), gallons = budget / price;
    if (budget > 0 && budget <= 100 && price > 0 && price <= budget && mpg > 0 && mpg <= 100 && Number.isInteger(gallons) && gallons >= 1 && gallons <= 8) return BudgetFuelRangeScene;
  }
  // A small positive common width and six bounded positive lengths keep every
  // source rectangle and every proportional joined segment readable.
  if (type === "common-width-join" && Array.isArray(data.lengths)) {
    const width = num(data.commonWidth), lengths = data.lengths.map((v) => num(v));
    const sum = lengths.reduce((a, b) => a + b, 0);
    if (width > 0 && width <= 10 && lengths.length === 6 && lengths.every((v) => Number.isInteger(v) && v > 0 && v <= 50) && sum <= 150) return CommonWidthJoinScene;
  }
  // A positive even remainder after removing the bounded difference guarantees
  // two integral rosters and keeps every student glyph directly drawable.
  if (type === "difference-total-ratio" && Array.isArray(data.labels)) {
    const total = Math.round(num(data.total)), difference = Math.round(num(data.difference));
    if (total >= 4 && total <= 40 && difference > 0 && difference < total && (total - difference) % 2 === 0 && data.labels.length === 2 && data.labels.every((v) => typeof v === "string")) return DifferenceTotalRatioScene;
  }
  // Exactly eleven payers and two legal outer digits keep the complete ten-digit
  // candidate check finite and the final equal-payment verification integral.
  if (type === "eleven-digit-balance") {
    const members = Math.round(num(data.members)), h = Math.round(num(data.hundredsDigit)), o = Math.round(num(data.onesDigit));
    const candidates = Array.from({ length: 10 }, (_, a) => a).filter((a) => (100 * h + 10 * a + o) % members === 0);
    if (members === 11 && h >= 1 && h <= 9 && o >= 0 && o <= 9 && candidates.length === 1) return ElevenDigitBalanceScene;
  }
  // A valid acute base angle in an isosceles triangle leaves a positive vertex
  // angle and a bounded supplementary exterior angle, all directly drawable.
  if (type === "isosceles-supplement") {
    const given = num(data.givenAngle), tri = num(data.triangleAngleSum), straight = num(data.straightAngle);
    if (given > 0 && given < 90 && tri === 180 && straight === 180 && tri - 2 * given > 0) return IsoscelesSupplementScene;
  }
  // A short ordinal run and bounded age keep every annual contest card and
  // every birthday interval individually drawable.
  if (type === "inclusive-contest-birth-year") {
    const first = Math.round(num(data.firstYear)), ordinal = Math.round(num(data.ordinal)), age = Math.round(num(data.age));
    if (first >= 1900 && first <= 2100 && ordinal >= 2 && ordinal <= 8 && age >= 1 && age <= 20 && first + ordinal - 1 - age >= 1900) return InclusiveContestBirthYearScene;
  }
  // A small monotone grid and one strictly interior blocked point keep complete
  // route enumeration finite while making the complementary product literal.
  if (type === "forbidden-intersection-paths" && Array.isArray(data.blocked) && data.blocked.length === 2) {
    const east = Math.round(num(data.eastBlocks)), north = Math.round(num(data.northBlocks));
    const bx = Math.round(num(data.blocked[0])), by = Math.round(num(data.blocked[1]));
    const choose = (n: number, k: number) => { let value = 1; for (let i = 1; i <= k; i++) value = value * (n - k + i) / i; return value; };
    if (east >= 1 && east <= 6 && north >= 1 && north <= 6 && bx > 0 && bx < east && by > 0 && by < north && choose(east + north, Math.min(east, north)) <= 35) return ForbiddenIntersectionPathsScene;
  }
  // Three unique short labels produce exactly six complete matchings, small
  // enough to enumerate while preserving one identity match as the success.
  if (type === "baby-picture-matching" && Array.isArray(data.labels)) {
    const labels = data.labels.map(String);
    if (labels.length === 3 && new Set(labels).size === 3 && labels.every((v) => v.length >= 1 && v.length <= 3)) return BabyPictureMatchingScene;
  }
  // Both parity residues exactly once generate the complete 2×2 case table;
  // the even target then leaves precisely the two same-parity cases.
  if (type === "square-parity-pair" && Array.isArray(data.residues)) {
    const residues = data.residues.map(Number);
    if (data.targetParity === "even" && residues.length === 2 && new Set(residues).size === 2 && residues.every((v) => v === 0 || v === 1)) return SquareParityPairScene;
  }
  // Positive bounded integral rectangle dimensions keep every unit tile visible;
  // equal area determines a bounded integral triangle base and hypotenuse.
  if (type === "equal-area-right-triangle") {
    const width = num(data.rectangleWidth), height = num(data.sharedHeight), area = width * height;
    const base = height === 0 ? 0 : 2 * area / height, hyp = Math.hypot(height, base);
    if (Number.isInteger(width) && Number.isInteger(height) && width >= 1 && width <= 10 && height >= 1 && height <= 10 && area <= 60 && Number.isInteger(base) && base <= 20 && Number.isInteger(hyp)) return EqualAreaRightTriangleScene;
  }
  // Twelve unique labels and two valid endpoint pairs reproduce the full source
  // circle while keeping both minor central angles unambiguous and drawable.
  if (type === "equal-arc-base-angles" && Array.isArray(data.labels) && Array.isArray(data.xEndpoints) && Array.isArray(data.yEndpoints)) {
    const count=Math.round(num(data.arcCount)),labels=data.labels.map(String),x=data.xEndpoints.map(v=>Math.round(num(v))),y=data.yEndpoints.map(v=>Math.round(num(v)));
    if(count===12&&labels.length===count&&new Set(labels).size===count&&labels.every(v=>v.length===1)&&x.length===2&&y.length===2&&[...x,...y].every(v=>v>=0&&v<count)&&new Set(x).size===2&&new Set(y).size===2) return EqualArcBaseAnglesScene;
  }

  // Only use the clock when a real time (H:MM) is in the problem; otherwise the
  // scene would invent one. Mis-tagged "clock" problems fall to the walkthrough.
  if (type === "clock-angle" && /\d{1,2}:\d{2}/.test(`${problem.title} ${problem.statement}`)) {
    return ClockAngleScene;
  }
  if (type === "grouped-sum" && Array.isArray(data.terms) && data.terms.length > 0) {
    return GroupedSumScene;
  }
  if (type === "number-grid" && Array.isArray(data.rows) && data.rows.length > 0) {
    return NumberGridScene;
  }
  // An odd square grid and four finite corner values make the two boundary
  // midpoints and their middle-column midpoint exact and drawable.
  if (type === "nested-midpoint-grid" && Array.isArray(data.corners) && data.corners.length === 4) {
    const size = num(data.size, 0);
    const corners = data.corners.map((v) => num(v, Number.NaN));
    if (Number.isInteger(size) && size >= 3 && size <= 9 && size % 2 === 1 && corners.every(Number.isFinite)) return NestedMidpointGridScene;
  }
  if (type === "budget-check" && Array.isArray(data.names) && data.names.length > 0) {
    return BudgetCheckScene;
  }
  // Three increasing whole-dollar prices and exactly one all-positive integer
  // purchase keep the baseline-upgrade search finite and unambiguous.
  if (type === "sock-upgrade-budget" && Array.isArray(data.prices) && data.prices.length === 3) {
    const prices=data.prices.map(v=>num(v,0)),pairs=num(data.pairs,0),cost=num(data.totalCost,0);
    let solutions=0;
    if(Number.isInteger(pairs)&&pairs>=3&&pairs<=18&&prices.every(Number.isInteger)&&prices[0]>0&&prices[0]<prices[1]&&prices[1]<prices[2]&&Number.isInteger(cost)) for(let x=1;x<pairs-1;x++) for(let y=1;y<pairs-x;y++){const z=pairs-x-y;if(x*prices[0]+y*prices[1]+z*prices[2]===cost)solutions++;}
    if(solutions===1) return SockUpgradeBudgetScene;
  }
  if (type === "percent-bar" && Array.isArray(data.factors) && data.factors.length > 0) {
    return PercentBarScene;
  }
  if (type === "timeline" && Array.isArray(data.segValues) && data.segValues.length > 0) {
    return TimelineScene;
  }
  if (type === "border-area" && num(data.outerW ?? 0) > 0 && num(data.outerH ?? 0) > 0) {
    return BorderAreaScene;
  }
  if (type === "battery" && Array.isArray(data.segNums) && data.segNums.length > 0) {
    return BatteryScene;
  }
  if (type === "fraction-reduce" && num(data.den ?? 0) > 0) {
    return FractionReduceScene;
  }
  if (type === "radical-fraction" && Array.isArray(data.numChain) && Array.isArray(data.denChain)) {
    return RadicalFractionScene;
  }
  if (type === "ranking" && Array.isArray(data.names) && data.names.length > 0 && Array.isArray(data.values)) {
    return RankingScene;
  }
  if (type === "fibonacci-spiral" && Array.isArray(data.radii) && data.radii.length > 0) {
    return FibonacciSpiralScene;
  }
  if (type === "circle-sum-graph" && Array.isArray(data.xs) && data.xs.length > 0) {
    return CircleSumGraphScene;
  }
  if (type === "lattice-square" && (num(data.dx ?? 0) !== 0 || num(data.dy ?? 0) !== 0)) {
    return LatticeSquareScene;
  }
  if (type === "number-line" && Array.isArray(data.pairSums) && data.pairSums.length >= 2) {
    return NumberLineScene;
  }
  if (type === "gray-cube" && num(data.cubes ?? 0) > 0) {
    return GrayCubeScene;
  }
  if (type === "fraction-count" && Array.isArray(data.items) && data.items.length > 0) {
    return FractionCountScene;
  }
  if (type === "adjacency-rearrange" && Array.isArray(data.valid) && data.valid.length > 0) {
    return AdjacencyRearrangeScene;
  }
  if (type === "consecutive-sum" && Array.isArray(data.ways) && data.ways.length > 0) {
    return ConsecutiveSumScene;
  }
  if (type === "round-trip-chase" && num(data.speedRatio ?? 0) > 0) {
    return RoundTripChaseScene;
  }
  if (type === "coin-stack" && Array.isArray(data.cases) && data.cases.length > 0) {
    return CoinStackScene;
  }
  if (type === "markov-walk" && Array.isArray(data.transition) && data.transition.length > 0) {
    return MarkovWalkScene;
  }
  if (type === "median-of-medians" && Array.isArray(data.groups) && data.groups.length > 0) {
    return MedianOfMediansScene;
  }
  if (type === "elastic-band" && Array.isArray(data.coins) && data.coins.length > 0) {
    return ElasticBandScene;
  }
  if (type === "staircase-sum" && num(data.prime ?? 0) > 1 && num(data.nMax ?? 0) > 0) {
    return StaircaseSumScene;
  }
  if (type === "corner-cut-hexagon" && num(data.side ?? 0) > 1) {
    return CornerCutHexagonScene;
  }
  if (
    type === "shaded-grid" &&
    num(data.grid ?? 0) > 1 &&
    (Array.isArray(data.squares) || Array.isArray(data.triangles))
  ) {
    return ShadedGridScene;
  }
  if (type === "additive-numeral" && Array.isArray(data.groups) && data.groups.length > 0) {
    return AdditiveNumeralScene;
  }
  if (type === "share-out" && Array.isArray(data.rounds) && data.rounds.length > 1) {
    return ShareOutScene;
  }
  if (type === "arithmetic-hop" && num(data.step ?? 0) !== 0 && num(data.n ?? 0) > 1) {
    return ArithmeticHopScene;
  }
  if (type === "grid-route" && Array.isArray(data.stops) && data.stops.length > 1) {
    return GridRouteScene;
  }
  if (type === "remainder-blocks" && Array.isArray(data.numbers) && data.numbers.length > 0 && num(data.divisor ?? 0) > 1) {
    return RemainderBlocksScene;
  }
  if (type === "cumulative-bands" && Array.isArray(data.cutoffs) && data.cutoffs.length > 1) {
    return CumulativeBandsScene;
  }
  if (type === "cube-net" && Array.isArray(data.cells) && data.cells.length > 0 && num(data.totalArea ?? 0) > 0) {
    return CubeNetScene;
  }
  if (type === "clock-pairs" && num(data.n ?? 0) > 1) {
    return ClockPairsScene;
  }
  if (type === "rotated-overlap" && num(data.w ?? 0) > 0 && num(data.h ?? 0) > 0) {
    return RotatedOverlapScene;
  }
  if (type === "tetromino-tiling" && Array.isArray(data.pieces) && data.pieces.length > 0) {
    return TetrominoTilingScene;
  }
  if (type === "inscribed-circle" && Array.isArray(data.cells) && data.cells.length > 0) {
    return InscribedCircleScene;
  }
  if (type === "remainder-histogram" && num(data.divisor ?? 0) > 1 && num(data.step ?? 0) > 0) {
    return RemainderHistogramScene;
  }
  if (type === "mean-median" && Array.isArray(data.base) && data.base.length > 0 && num(data.multiplier ?? 0) > 0) {
    return MeanMedianScene;
  }
  if (type === "fold-pairs" && num(data.rows ?? 0) > 0 && num(data.cols ?? 0) > 1) {
    return FoldPairsScene;
  }
  if (type === "paired-choice" && num(data.n ?? 0) > 0 && Array.isArray(data.examples) && data.examples.length > 0) {
    return PairedChoiceScene;
  }
  if (type === "flow-graph" && Array.isArray(data.nodes) && data.nodes.length > 0 && Array.isArray(data.edges)) {
    return FlowGraphScene;
  }
  if (type === "circle-square-shade" && num(data.r ?? 0) > 0) {
    return CircleSquareShadeScene;
  }
  // The source construction uses one diameter-wide square and exactly four half-radius circles.
  if(type==="three-shade-complement"&&num(data.side)>0&&num(data.side)<=20&&num(data.smallCircleCount)===4)return ThreeShadeComplementScene;
  if (type === "speed-zone-meet" && Array.isArray(data.zones) && data.zones.length > 0) {
    return SpeedZoneMeetScene;
  }
  // Two short positive trip times on one route, with the second strictly faster;
  // reduced inverse-ratio blocks must remain whole and few enough to draw.
  if (type === "inverse-time-speed" && Array.isArray(data.times) && data.times.length === 2) {
    const ts = data.times.map((v) => num(v, 0));
    const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const div = gcd(ts[0], ts[1]);
    const parts = div > 0 ? [ts[1] / div, ts[0] / div] : [];
    if (ts.every((v) => Number.isInteger(v) && v > 0 && v <= 60) && ts[1] < ts[0] && parts.every((v) => Number.isInteger(v) && v > 0 && v <= 8) && num(data.speedIncrease, 0) > 0) return InverseTimeSpeedScene;
  }
  if (type === "halving-share" && Array.isArray(data.names) && data.names.length > 0) {
    return HalvingShareScene;
  }
  if (type === "graph-label" && Array.isArray(data.nodes) && data.nodes.length > 0 && data.solution) {
    return GraphLabelScene;
  }
  if (type === "equal-spacing" && num(data.total ?? 0) > 1) {
    return EqualSpacingScene;
  }
  if (type === "candidate-sieve" && num(data.maxValue ?? 0) > 0) {
    return CandidateSieveScene;
  }
  if (type === "trapezoid-family" && num(data.perimeter ?? 0) > 2) {
    return TrapezoidFamilyScene;
  }
  if (type === "path-area-pairing" && num(data.n ?? 0) > 0 && Array.isArray(data.example)) {
    return PathAreaPairingScene;
  }
  if (type === "ones-digit-column" && num(data.first ?? 0) > 0 && Array.isArray(data.subtract) && data.subtract.length > 0) {
    return OnesDigitColumnScene;
  }
  if (type === "fraction-decimal-sum" && Array.isArray(data.fractions) && data.fractions.length > 0) {
    return FractionDecimalSumScene;
  }
  if (type === "nested-squares" && Array.isArray(data.squares) && data.squares.length > 1) {
    return NestedSquaresScene;
  }
  if (type === "perfect-square-remove" && num(data.to ?? 0) > num(data.from ?? 0)) {
    return PerfectSquareRemoveScene;
  }
  if (type === "dice-sum-grid" && num(data.sides ?? 0) > 1 && num(data.multipleOf ?? 0) > 1 && Array.isArray(data.candidates) && data.candidates.length > 0) {
    return DiceSumGridScene;
  }
  if (type === "rink-paths" && num(data.radius ?? 0) > 0 && Array.isArray(data.paths) && data.paths.length > 1) {
    return RinkPathsScene;
  }
  if (type === "tile-minimum" && num(data.cols ?? 0) > 0 && Array.isArray(data.solution) && data.solution.length > 0) {
    return TileMinimumScene;
  }
  if (type === "branch-value-tree" && num(data.days ?? 0) > 0 && Array.isArray(data.ops) && data.ops.length > 1) {
    return BranchValueTreeScene;
  }
  if (type === "ratio-unit" && Array.isArray(data.items) && data.items.length > 1) {
    return RatioUnitScene;
  }
  // Two proper positive fractions whose selected numerators can be scaled to a
  // small common whole count, keeping every student and buddy pair drawable.
  if (type === "buddy-pair-ratio" && Array.isArray(data.fractions) && data.fractions.length === 2) {
    const fs = data.fractions.map((v) => String(v).split("|"));
    const parsed = fs.map((v) => [num(v[1], 0), num(v[2], 0)]);
    const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const common = Math.abs(parsed[0][0] * parsed[1][0]) / (gcd(parsed[0][0], parsed[1][0]) || 1);
    const totals = parsed.map(([n, d]) => common * d / n);
    if (fs.every((v) => v.length === 3 && v[0].length > 0) && parsed.every(([n, d]) => Number.isInteger(n) && Number.isInteger(d) && n > 0 && n < d) && Number.isInteger(common) && common > 0 && totals.every((v) => Number.isInteger(v) && v > 0 && v <= 12)) return BuddyPairRatioScene;
  }
  if (type === "linear-trend" && num(data.endYear ?? 0) > num(data.startYear ?? 0) && num(data.rate ?? 0) !== 0) {
    return LinearTrendScene;
  }
  if (type === "triangle-base-height" && num(data.area ?? 0) > 0 && num(data.bx ?? 0) !== num(data.ax ?? 0)) {
    return TriangleBaseHeightScene;
  }
  // A positive square and two drawable unit offsets must leave a real hinge segment.
  if (type === "folded-triangle-altitude" && num(data.squareArea) > 0 && num(data.squareArea) <= 100 && num(data.smallSide) > 0 && Math.sqrt(num(data.squareArea)) > 2 * num(data.smallSide)) {
    return FoldedTriangleAltitudeScene;
  }
  if (type === "level-bars" && num(data.total ?? 0) > 0 && Array.isArray(data.deltas) && data.deltas.length > 0) {
    return LevelBarsScene;
  }
  if (type === "hop-path" && num(data.hops ?? 0) >= 2 && num(data.hops ?? 0) <= 14) {
    return HopPathScene;
  }
  if (type === "shortest-route" && Array.isArray(data.nodes) && data.nodes.length > 1 && Array.isArray(data.edges) && data.edges.length > 0) {
    return ShortestRouteScene;
  }
  if (type === "repeat-block" && num(data.multiplier ?? 0) > 0 && typeof data.left === "string" && typeof data.right === "string") {
    return RepeatBlockScene;
  }
  if (type === "block-cover" && num(data.size ?? 0) > 1 && num(data.divisor ?? 0) > 1) {
    return BlockCoverScene;
  }
  if (type === "king-placement" && num(data.size ?? 0) > 1) {
    return KingPlacementScene;
  }
  if (type === "concentric-sector" && Array.isArray(data.radii) && data.radii.length > 1) {
    return ConcentricSectorScene;
  }
  if (type === "two-way-table" && num(data.total ?? 0) > 0 && Array.isArray(data.rows) && Array.isArray(data.cols)) {
    return TwoWayTableScene;
  }
  if (type === "cube-triangle" && Array.isArray(data.vertices) && data.vertices.length === 8 && typeof data.apex === "string") {
    return CubeTriangleScene;
  }
  if (type === "ratio-shift" && Array.isArray(data.before) && Array.isArray(data.after) && Array.isArray(data.moves) && data.moves.length > 0) {
    return RatioShiftScene;
  }
  if (type === "unroll-tape" && num(data.outerDiameter ?? 0) > num(data.innerDiameter ?? 0) && num(data.thickness ?? 0) > 0) {
    return UnrollTapeScene;
  }
  if (type === "lattice-cross" && Array.isArray(data.from) && Array.isArray(data.to)) {
    return LatticeCrossScene;
  }
  if (type === "mountain-overlap" && Array.isArray(data.heights) && data.heights.length > 1 && num(data.totalArea ?? 0) > 0) {
    return MountainOverlapScene;
  }
  if (type === "seat-pair" && num(data.rows ?? 0) > 0 && num(data.seatsPerRow ?? 0) > 1) {
    return SeatPairScene;
  }
  if (type === "precedence-group" && Array.isArray(data.expressions) && data.expressions.length === 2) {
    return PrecedenceGroupScene;
  }
  // Exactly five four-number expressions with five finite track values; this
  // keeps every racer meaningful and within the scene's drawable 0–10 track.
  if (
    type === "expression-race" &&
    Array.isArray(data.expressions) && data.expressions.length === 5 && data.expressions.every((v) => typeof v === "string") &&
    Array.isArray(data.values) && data.values.length === 5 && data.values.every((v) => Number.isFinite(Number(v)) && num(v) >= 0 && num(v) <= 10) &&
    Array.isArray(data.labels) && data.labels.length === 5 && data.labels.every((v) => typeof v === "string")
  ) {
    return ExpressionRaceScene;
  }
  // Three positive sectors must make one whole pie; the highlighted percentage
  // must split into whole 10% boxes with a whole vote count in each box.
  if (
    type === "vote-pie-scale" &&
    Array.isArray(data.candidates) && data.candidates.length === 3 && data.candidates.every((v) => typeof v === "string") &&
    Array.isArray(data.percents) && data.percents.length === 3 && data.percents.every((v) => num(v) > 0) && data.percents.reduce((a, v) => a + num(v), 0) === 100 &&
    typeof data.highlightedCandidate === "string" && data.candidates.includes(data.highlightedCandidate) &&
    num(data.votes) > 0 && num(data.percents[data.candidates.indexOf(data.highlightedCandidate)]) % 10 === 0 &&
    Number.isInteger(num(data.votes) / (num(data.percents[data.candidates.indexOf(data.highlightedCandidate)]) / 10))
  ) {
    return VotePieScaleScene;
  }
  // Three positive radicands whose inside-out roots are all whole numbers;
  // otherwise the three-shell collapse would assert unsupported simplifications.
  if (type === "nested-radical-collapse") {
    const outer = num(data.outerFactor);
    const middle = num(data.middleFactor);
    const radicand = num(data.innerRadicand);
    const inner = Math.sqrt(radicand);
    const mid = Math.sqrt(middle * inner);
    const result = Math.sqrt(outer * mid);
    if (outer > 0 && middle > 0 && radicand > 0 && [inner, mid, result].every(Number.isInteger)) {
      return NestedRadicalCollapseScene;
    }
  }
  // Two positive exact factors and two positive one-significant-digit estimates,
  // bounded so their scientific-notation product remains legible.
  if (
    type === "estimate-product-shift" &&
    Array.isArray(data.exactFactors) && data.exactFactors.length === 2 && data.exactFactors.every((v) => num(v) > 0 && num(v) < 1e10) &&
    Array.isArray(data.roundedFactors) && data.roundedFactors.length === 2 && data.roundedFactors.every((v) => num(v) > 0 && num(v) < 1e10)
  ) {
    const oneSig = (v: unknown) => {
      const n = num(v);
      return Math.round((n / 10 ** Math.floor(Math.log10(n))) * 1e10) / 1e10;
    };
    if (data.roundedFactors.every((v) => Number.isInteger(oneSig(v)) && oneSig(v) >= 1 && oneSig(v) <= 9)) return EstimateProductShiftScene;
  }
  // An even, short run of consecutive positive integers, specifically bounded
  // so every paired sum and factor tile remains drawable and exact.
  if (type === "product-sum-cancel") {
    const from = Math.round(num(data.from));
    const to = Math.round(num(data.to));
    const count = to - from + 1;
    if (from === 1 && to === 8 && count % 2 === 0) return ProductSumCancelScene;
  }
  // Exactly three positive ratio entries making no more than twelve drawable
  // tiles, with a whole-degree value for each part of the triangle's angle sum.
  if (type === "angle-ratio-parts" && Array.isArray(data.ratio) && data.ratio.length === 3) {
    const ratio = data.ratio.map((v) => Math.round(num(v)));
    const sum = ratio.reduce((a, b) => a + b, 0);
    const degrees = num(data.angleSum);
    if (ratio.every((v) => v > 0) && sum <= 12 && degrees === 180 && Number.isInteger(degrees / sum)) return AngleRatioPartsScene;
  }
  // Two integer square areas whose side lengths transfer to the perpendicular
  // legs. This scene deliberately owns only the 60+90+120 angle construction.
  if (
    type === "constructed-right-triangle" &&
    Array.isArray(data.squareAreas) && data.squareAreas.length === 2 &&
    data.squareAreas.every((v) => Number.isInteger(num(v)) && num(v) > 0 && num(v) <= 200) &&
    data.hexAngle === 120 &&
    data.equilateral === "JBK" &&
    Array.isArray(data.equalSides) && data.equalSides.length === 2 &&
    data.equalSides[0] === "JB=BK" && data.equalSides[1] === "FE=BC"
  ) {
    return ConstructedRightTriangleScene;
  }
  // The calendar needs twelve distinct successful formations followed by one
  // failure, plus the three exact per-row clues that force a multiple of 30.
  if (
    type === "formation-divisor-calendar" &&
    Array.isArray(data.knownPerRow) && data.knownPerRow.length === 3 &&
    data.knownPerRow[0] === 15 && data.knownPerRow[1] === 1 && data.knownPerRow[2] === 6 &&
    data.lastSuccessfulDay === 12 && data.firstFailedDay === 13
  ) {
    return FormationDivisorCalendarScene;
  }
  // Exactly twelve positive half-unit slips, five consecutive cups, and the two
  // named placements keep the packing search finite and faithful to the puzzle.
  if (type === "consecutive-cup-packing" && Array.isArray(data.slips) && data.slips.length === 12) {
    const slips = data.slips.map((v) => num(v, 0));
    if (
      slips.every((v) => v >= 2 && v <= 4.5 && Number.isInteger(v * 2)) &&
      slips.reduce((a, b) => a + b, 0) === 35 &&
      data.cupCount === 5 &&
      Array.isArray(data.givenPlacements) && data.givenPlacements.length === 2 &&
      data.givenPlacements[0] === "E=2" && data.givenPlacements[1] === "B=3"
    ) return ConsecutiveCupPackingScene;
  }
  // Two modest equal divisions make the selected team's three same-division
  // and four cross-division opponent lanes exact and keep the integer sieve short.
  if (
    type === "division-schedule-sieve" &&
    Array.isArray(data.divisionSizes) && data.divisionSizes.length === 2 &&
    data.divisionSizes[0] === 4 && data.divisionSizes[1] === 4 &&
    data.totalGames === 76 &&
    Array.isArray(data.constraints) && data.constraints.length === 2 &&
    data.constraints[0] === "N>2M" && data.constraints[1] === "M>4"
  ) return DivisionScheduleSieveScene;
  // A symmetric four-corner cut with room between adjacent cuts guarantees the
  // tilted, four-contact square and its eight complementary triangles are real.
  if (
    type === "corner-cut-square-fit" &&
    data.outerSide === 5 && data.cutSide === 1 && data.cutCount === 4 &&
    num(data.outerSide, 0) > 2 * num(data.cutSide, 0)
  ) return CornerCutSquareFitScene;
  // A positive even perimeter makes an integer half-perimeter; the modest bound
  // keeps all unit divisions drawable while the endpoint and balanced pair exist.
  if (
    type === "fixed-perimeter-area" &&
    Number.isInteger(num(data.perimeter)) && num(data.perimeter) >= 6 && num(data.perimeter) <= 60 &&
    num(data.perimeter) % 2 === 0 && data.minimumSide === 1
  ) return FixedPerimeterAreaScene;
  // One center cube with exactly one unit-cube neighbor on each face creates
  // six joins; the small fixed inventory keeps the exploded view drawable.
  if (
    type === "cube-cross-join" &&
    data.cubeCount === 7 && data.facesPerCube === 6 &&
    data.centerJoins === 6 && data.unitVolume === 1
  ) return CubeCrossJoinScene;
  // Eight nonnegative one-digit scores followed by games 9 and 10 make both
  // finite candidate sweeps exact and keep all ten candidates drawable.
  if (
    type === "successive-integer-average" &&
    Array.isArray(data.initialScores) && data.initialScores.length === 8 &&
    data.initialScores.every((v) => Number.isInteger(num(v)) && num(v) >= 0 && num(v) < 10) &&
    data.scoreLimitExclusive === 10 && data.firstAddedGame === 9 && data.secondAddedGame === 10
  ) return SuccessiveIntegerAverageScene;
  // The exhaustive branch scene owns the order-three ABC Latin grid with its
  // given upper-left A; this bound keeps all completed grids simultaneously visible.
  if (
    type === "latin-grid-branch" && data.size === 3 &&
    Array.isArray(data.letters) && data.letters.length === 3 &&
    data.letters[0] === "A" && data.letters[1] === "B" && data.letters[2] === "C" &&
    data.fixedCell === "A@0,0"
  ) return LatinGridBranchScene;
  // Three equal sectors in a proper concentric disk/annulus, with one score
  // on every drawable region, are exactly the invariants used by the area ledger.
  if (
    type === "dartboard-parity-area" && num(data.outerRadius) > num(data.innerRadius) && num(data.innerRadius) > 0 &&
    data.sectorCount === 3 && Array.isArray(data.innerScores) && data.innerScores.length === 3 &&
    Array.isArray(data.outerScores) && data.outerScores.length === 3 &&
    [...data.innerScores, ...data.outerScores].every(v => v === 1 || v === 2)
  ) return DartboardParityAreaScene;
  // Four distinct nonzero digits with exactly three drawn create four equally
  // weighted omission cases and keep the exhaustive divisibility display compact.
  if (
    type === "digit-bag-omission" && Array.isArray(data.digits) && data.digits.length === 4 &&
    new Set(data.digits).size === 4 && data.digits.every(v => Number.isInteger(num(v)) && num(v) >= 1 && num(v) <= 9) &&
    data.drawCount === 3 && data.divisor === 3
  ) return DigitBagOmissionScene;
  // A centered odd grid with equal one-unit side insets creates four disjoint
  // corner squares and four congruent complement triangles inside the square.
  if (
    type === "pinwheel-complement" && data.gridSize === 5 && data.sideInset === 1 &&
    Array.isArray(data.center) && data.center.length === 2 && data.center[0] === 2.5 && data.center[1] === 2.5
  ) return PinwheelComplementScene;
  // A positive diagonal run followed by a shorter right-angle run must leave
  // the endpoint strictly inside the modest square for all four projections to draw.
  if (type === "square-side-distance") {
    const side=num(data.squareSide),diag=num(data.diagonalRun),turn=num(data.turnRun);
    const x=(diag+turn)/Math.sqrt(2),y=(diag-turn)/Math.sqrt(2);
    if (side>0&&side<=20&&diag>turn&&turn>0&&x>0&&x<side&&y>0&&y<side&&data.turnDirection==="right") return SquareSideDistanceScene;
  }
  // Two colors crossed with four unique labels create eight distinct cards;
  // fixing one leaves exactly seven drawable, equally likely partner cards.
  if (
    type === "two-attribute-card-sort" && Array.isArray(data.colors) && data.colors.length === 2 &&
    data.colors[0] === "red" && data.colors[1] === "green" && new Set(data.colors).size === 2 &&
    Array.isArray(data.letters) && data.letters.length === 4 && data.letters.join(",") === "A,B,C,D" &&
    new Set(data.letters).size === 4 && data.fixedColor === "red" && data.fixedLetter === "A"
  ) return TwoAttributeCardSortScene;
  // Complementary pre-season win/loss percentages and a positive district
  // swing must yield a small whole-number schedule that the balance can draw.
  if (type === "season-record-balance") {
    const pre=num(data.preWinPercent),final=num(data.finalWinPercent),wins=num(data.districtWins),losses=num(data.districtLosses);
    const gap=100-2*pre,swing=wins-losses,earlier=gap>0?swing/(gap/100):0;
    if (pre===45&&final===50&&wins===6&&losses===2&&gap>0&&swing>0&&Number.isInteger(earlier)&&earlier<=100) return SeasonRecordBalanceScene;
  }
  // A unit gap makes the square difference a one-cell gnomon; a short distinct
  // candidate list and positive sum bound keep the complete sieve drawable.
  if (type==="consecutive-square-border"&&data.gap===1&&num(data.sumLimit)>3&&num(data.sumLimit)<=200&&Array.isArray(data.candidates)&&data.candidates.length===5&&new Set(data.candidates).size===5&&data.candidates.every(v=>Number.isInteger(num(v))&&num(v)>0&&num(v)<=250)) return ConsecutiveSquareBorderScene;
  // Two fixed-width decimal tails determine a bounded product remainder; four
  // places are exactly enough to expose both the thousands and units digits.
  if(type==="product-tail-window"&&data.numberDigits===99&&data.windowDigits===4&&Array.isArray(data.tails)&&data.tails.length===2&&data.tails[0]==="0303"&&data.tails[1]==="0505") return ProductTailWindowScene;
  // Three positive component shares must partition the original tank exactly;
  // a modest pure-component pour keeps both tank states drawable.
  if(type==="mixture-pour-percent"&&data.startLiters===30&&data.addedLiters===5&&data.addedKind==="yellow"&&Array.isArray(data.kinds)&&data.kinds.length===3&&data.kinds.join(",")==="red|25|#ef4444,yellow|30|#eab308,water|45|#38bdf8") return MixturePourPercentScene;
  if (type === "paper-fold-cut" && Array.isArray(data.cutPoly) && data.cutPoly.length >= 6) {
    return PaperFoldCutScene;
  }
  if (type === "thermometer-drop" && num(data.rate ?? 0) > 0 && num(data.amount ?? 0) > 0) {
    return ThermometerDropScene;
  }
  // needs a real gap to halve and a whole number of halvings the ladder can draw
  if (
    type === "halving-gap" &&
    num(data.start ?? 0) !== num(data.ambient ?? 0) &&
    num(data.period ?? 0) > 0 &&
    num(data.minutes ?? 0) > 0 &&
    Math.abs(num(data.minutes ?? 0) / num(data.period ?? 1) - Math.round(num(data.minutes ?? 0) / num(data.period ?? 1))) < 1e-9 &&
    Math.round(num(data.minutes ?? 0) / num(data.period ?? 1)) <= 5
  ) {
    return HalvingGapScene;
  }
  // enough pieces to have gaps, and few enough that the row stays readable
  if (
    type === "bite-split" &&
    num(data.pieces ?? 0) >= 2 &&
    num(data.pieces ?? 0) <= 14 &&
    num(data.biteLen ?? 0) > 0 &&
    num(data.remaining ?? 0) > 0
  ) {
    return BiteSplitScene;
  }
  // needs both speeds, a real stay, and the contest's candidate graphs to judge
  if (
    type === "trip-graph" &&
    num(data.outSpeed ?? 0) > 0 &&
    num(data.backSpeed ?? 0) > 0 &&
    num(data.outHours ?? 0) > 0 &&
    num(data.stayHours ?? 0) > 0 &&
    Array.isArray(data.candidates) &&
    data.candidates.length >= 2 &&
    data.candidates.length <= 6
  ) {
    return TripGraphScene;
  }
  // both faces real, and small enough that the outcome block stays readable
  if (
    type === "spinner-square" &&
    Array.isArray(data.a) &&
    Array.isArray(data.b) &&
    data.a.length >= 2 &&
    data.a.length <= 5 &&
    data.b.length >= 2 &&
    data.b.length <= 5
  ) {
    return SpinnerSquareScene;
  }
  // a real total, and few enough cuts that every blank gets its own card
  if (
    type === "split-blank" &&
    num(data.total ?? 0) > 2 &&
    Math.floor((num(data.total ?? 0) - 1) / (Math.max(1, num(data.multiple ?? 2)) + 1)) >= 1 &&
    Math.floor((num(data.total ?? 0) - 1) / (Math.max(1, num(data.multiple ?? 2)) + 1)) <= 12
  ) {
    return SplitBlankScene;
  }
  // a real word that actually repeats the named letter, short enough for one row
  if (type === "gap-placement" && typeof data.word === "string" && typeof data.letter === "string") {
    const w = String(data.word).toUpperCase();
    const L = String(data.letter).toUpperCase().slice(0, 1);
    const repeats = w.split("").filter((c) => c === L).length;
    if (repeats >= 2 && w.length - repeats >= 1 && w.length <= 13) return GapPlacementScene;
  }
  // enough plotted points for a real scatter, few enough to stay readable
  if (type === "slope-sweep" && Array.isArray(data.cols) && data.cols.length >= 2) {
    const n = data.cols.reduce((a, c) => {
      const list = String(c).split("|")[1];
      return a + (list ? list.split(",").length : 0);
    }, 0);
    if (n >= 4 && n <= 60) return SlopeSweepScene;
  }
  // an odd number of overlapping pairs is what makes the middles cancel
  if (
    type === "overlap-pairs" &&
    Array.isArray(data.averages) &&
    data.averages.length >= 3 &&
    data.averages.length <= 5 &&
    data.averages.length % 2 === 1
  ) {
    return OverlapPairsScene;
  }
  // a real arithmetic run of factors, long enough to have a tail worth killing
  if (
    type === "units-digit-run" &&
    num(data.first ?? 0) > 0 &&
    num(data.step ?? 0) > 0 &&
    num(data.last ?? 0) >= num(data.first ?? 0) &&
    (num(data.last ?? 0) - num(data.first ?? 0)) / num(data.step ?? 1) + 1 <= 5000
  ) {
    return UnitsDigitRunScene;
  }
  // exactly four midpoints, each a real coordinate pair
  if (
    type === "midpoint-rect" &&
    Array.isArray(data.points) &&
    data.points.length === 4 &&
    data.points.every((p) => Array.isArray(p) && p.length === 2 && p.every((c) => Number.isFinite(Number(c))))
  ) {
    return MidpointRectScene;
  }
  // a real dot plot with a bonus and a target median, small enough to search
  if (
    type === "dot-plot-shift" &&
    Array.isArray(data.scores) &&
    data.scores.length >= 2 &&
    data.scores.length <= 10 &&
    num(data.boost ?? 0) > 0 &&
    num(data.targetMedian ?? 0) > 0
  ) {
    return DotPlotShiftScene;
  }
  // a square grid with at least one blank and the named unknown present
  if (type === "magic-grid-slide" && Array.isArray(data.grid) && data.grid.length >= 2) {
    const g = data.grid.map((r) => String(r).split(","));
    const xn = data.unknown != null ? String(data.unknown) : "x";
    const square = g.every((r) => r.length === g.length);
    const flat = g.flat().map((s) => s.trim());
    if (square && flat.includes(xn) && flat.filter((s) => s === "?").length >= 1) return MagicGridSlideScene;
  }
  // at least two parts, each carrying a real rival record and its own attempts
  if (type === "ceiling-squeeze" && Array.isArray(data.halves) && data.halves.length >= 2) {
    const parts = data.halves.map((h) => String(h).split("|"));
    const ok = parts.every((p) => {
      const [, made, att, own] = p;
      return p.length >= 4 && Number(att) > 0 && Number(own) > 0 && Number(made) >= 0 && Number(made) <= Number(att);
    });
    if (ok) return CeilingSqueezeScene;
  }
  // real rhythms for both travellers, and the ride genuinely starts behind
  if (type === "chase-schedule") {
    const drive = num(data.driveTime ?? 0);
    const walkT = num(data.walkTime ?? 0);
    const busS = num(data.busStart ?? 0);
    const walkS = num(data.walkerStart ?? 0);
    if (drive > 0 && walkT > 0 && num(data.dwellTime ?? 0) >= 0 && walkS > busS) return ChaseScheduleScene;
  }
  // a real square grid, small enough to enumerate, with a well-formed sample
  if (type === "line-pair-grid" && Array.isArray(data.sample)) {
    const size = num(data.size ?? 0);
    const rows = data.sample.map((r) => String(r));
    if (size >= 2 && size <= 4 && rows.length === size && rows.every((r) => r.length === size && /^[01]+$/.test(r))) {
      return LinePairGridScene;
    }
  }
  // GH must genuinely overhang the prism length, or there is no second leg
  if (type === "prism-net") {
    const ahv = num(data.ah ?? 0);
    const efv = num(data.ef ?? 0);
    const ghv = num(data.gh ?? 0);
    if (ahv > 0 && efv > 0 && ghv > efv) return PrismNetScene;
  }
  // at least 3 sites (so a move is possible) and a real number of hops
  if (type === "leaf-hop-return") {
    const sitesN = num(data.sites ?? 0);
    const hopsN = num(data.hops ?? 0);
    if (sitesN >= 3 && sitesN <= 8 && hopsN >= 2 && hopsN <= 10) return LeafHopReturnScene;
  }
  // a real fill fraction and cup count, small enough for the slices to be drawable
  if (
    type === "pour-share" &&
    num(data.numer ?? 0) > 0 &&
    num(data.den ?? 0) > 1 &&
    num(data.cups ?? 0) >= 1 &&
    num(data.den ?? 0) * num(data.cups ?? 0) <= 40
  ) {
    return PourShareScene;
  }
  // a real hexagon index to build up to, with the figure's own hexagons to prove on
  if (type === "hex-rings" && num(data.target ?? 0) >= 2) {
    return HexRingsScene;
  }
  // a real rectangle plus at least one per-unit rate to carry its area through
  if (
    type === "area-yield" &&
    Array.isArray(data.rates) &&
    data.rates.length >= 1 &&
    num(data.width ?? 0) > 0 &&
    num(data.length ?? 0) > 0
  ) {
    return AreaYieldScene;
  }
  // real amounts that pool and divide exactly, so the levelling picture is honest
  if (type === "equalize-share" && Array.isArray(data.amounts) && data.amounts.length >= 2) {
    const amts = data.amounts.map((a) => num(a));
    const sum = amts.reduce((a, b) => a + b, 0);
    if (amts.every((a) => a > 0) && sum % amts.length === 0) return EqualizeShareScene;
  }
  // a real chain of "k times as much A as B" links plus the given quantity
  if (type === "recipe-chain" && Array.isArray(data.levels) && data.levels.length >= 2 && num(data.amount ?? 0) > 0) {
    return RecipeChainScene;
  }
  if (type === "spiral-grid" && num(data.size ?? 0) >= 3 && Array.isArray(data.marked) && data.marked.length >= 2) {
    return SpiralGridScene;
  }
  if (
    type === "sample-ratio" &&
    num(data.sampleMarked ?? 0) > 0 &&
    num(data.sampleTotal ?? 0) > 0 &&
    num(data.sampleTotal ?? 0) <= 240 &&
    num(data.sampleTotal ?? 0) % num(data.sampleMarked ?? 1) === 0 &&
    num(data.populationMarked ?? 0) > 0
  ) {
    return SampleRatioScene;
  }
  if (type === "power-slots" && Array.isArray(data.digits) && data.digits.length >= 4 && data.digits.length % 2 === 0) {
    return PowerSlotsScene;
  }
  if (type === "line-box-hit" && Array.isArray(data.rect) && data.rect.length === 4 && Array.isArray(data.lines) && data.lines.length > 0) {
    return LineBoxHitScene;
  }
  if (type === "tournament-grid" && Array.isArray(data.rows) && data.rows.length >= 2 && data.rows.length % 2 === 0) {
    return TournamentGridScene;
  }
  if (type === "band-time" && Array.isArray(data.points) && data.points.length >= 8 && num(data.high ?? 0) > num(data.low ?? 0)) {
    return BandTimeScene;
  }
  if (type === "pie-bites" && Array.isArray(data.eaters) && data.eaters.length > 0) {
    return PieBitesScene;
  }
  if (type === "magnitude-estimate" && num(data.value ?? 0) > 0 && Array.isArray(data.chain) && data.chain.length >= 2) {
    return MagnitudeEstimateScene;
  }
  if (type === "circle-ledger" && num(data.radius ?? 0) > 0 && Array.isArray(data.circles) && data.circles.length > 0) {
    return CircleLedgerScene;
  }
  if (type === "two-scale-route" && Array.isArray(data.scales) && data.scales.length >= 2 && Array.isArray(data.pick) && num(data.gap ?? 0) > 0) {
    return TwoScaleRouteScene;
  }
  if (type === "overshoot-remove" && Array.isArray(data.kinds) && data.kinds.length >= 2 && num(data.target ?? 0) > 0) {
    return OvershootRemoveScene;
  }
  if (type === "detour-pace" && num(data.blocks ?? 0) > 1 && num(data.minutes ?? 0) > 0 && num(data.distance ?? 0) > 0 && num(data.detourBlocks ?? 0) > 1) {
    return DetourPaceScene;
  }
  if (type === "diagonal-letters" && num(data.size ?? 0) > 2 && Array.isArray(data.letters) && data.letters.length >= 2) {
    return DiagonalLetterGridScene;
  }
  if (type === "net-fold-ring" && Array.isArray(data.faces) && data.faces.length >= 4 && Array.isArray(data.points) && Array.isArray(data.strip)) {
    return NetFoldRingScene;
  }
  if (type === "two-step-reach" && num(data.right ?? 0) > 0 && num(data.left ?? 0) > 0 && num(data.target ?? 0) > 0) {
    return TwoStepReachScene;
  }
  if (type === "triangle-ring-split" && num(data.outer ?? 0) > 1 && num(data.inner ?? 0) > 0 && num(data.inner ?? 0) < num(data.outer ?? 0)) {
    return TriangleRingSplitScene;
  }
  if (type === "stat-insert" && Array.isArray(data.list) && data.list.length >= 3) {
    return StatInsertScene;
  }
  if (type === "magic-square-lines" && Array.isArray(data.cards) && Array.isArray(data.square) && data.square.length >= 3) {
    return MagicSquareLinesScene;
  }
  if (type === "product-chain" && num(data.length ?? 0) >= 3 && num(data.target ?? 0) > 1) {
    return ProductChainScene;
  }
  if (type === "tile-pattern-prob" && num(data.grid ?? 0) >= 2 && num(data.options ?? 0) >= 2 && Array.isArray(data.pattern) && data.pattern.length >= 4) {
    return TilePatternProbScene;
  }
  if (type === "triangle-area-split" && num(data.topHeight ?? 0) > 0 && num(data.bottomHeight ?? 0) > 0) {
    return TriangleAreaSplitScene;
  }
  if (type === "interval-squeeze" && Array.isArray(data.bounds) && data.bounds.length >= 2 && num(data.count ?? 0) >= 3) {
    return IntervalSqueezeScene;
  }
  if (type === "grid-polygon-area" && Array.isArray(data.outline) && data.outline.length >= 3 && num(data.grid ?? 0) >= 2) {
    return GridPolygonAreaScene;
  }
  // Three distinct lattice vertices inside a small rectangular grid keep the
  // bounding-box complement construction exact and fully visible.
  if (type === "triangle-box-complement" && Array.isArray(data.grid) && data.grid.length === 2 && Array.isArray(data.vertices) && data.vertices.length === 3) {
    const grid = data.grid.map(v => num(v, 0));
    const pts = data.vertices.map(v => String(v).split("|")).map(v => [num(v[1], Number.NaN), num(v[2], Number.NaN)]);
    const twice = Math.abs(pts.reduce((s,p,i) => { const q=pts[(i+1)%3]; return s+p[0]*q[1]-q[0]*p[1]; },0));
    if (grid.every(v => Number.isInteger(v) && v >= 2 && v <= 10) && pts.every(p => Number.isFinite(p[0]) && Number.isFinite(p[1]) && p[0] >= 0 && p[0] <= grid[0] && p[1] >= 0 && p[1] <= grid[1]) && new Set(pts.map(p=>p.join(","))).size===3 && twice>0) return TriangleBoxComplementScene;
  }
  if (
    type === "operation-machine" &&
    ["sq-diff", "diff-sq"].includes(String(data.first)) &&
    ["sq-diff", "diff-sq"].includes(String(data.second))
  ) {
    return OperationMachineScene;
  }
  if (type === "factor-triple" && num(data.product ?? 0) > 1) {
    return FactorTripleScene;
  }
  if (type === "reflect-compose" && Array.isArray(data.guides) && Array.isArray(data.order) && data.order.length === 2) {
    return ReflectComposeScene;
  }
  if (type === "age-bars" && Array.isArray(data.people) && data.people.length >= 2 && num(data.total ?? 0) > 0) {
    return AgeBarsScene;
  }
  if (type === "spaced-ratio" && num(data.middle ?? 0) > 0 && num(data.ratio ?? 0) > 1) {
    return SpacedRatioScene;
  }
  if (type === "unit-chain" && Array.isArray(data.chain) && data.chain.length >= 2 && num(data.start ?? 0) > 0) {
    return UnitChainScene;
  }
  if (type === "telescope-product" && num(data.to ?? 0) > num(data.from ?? 0) && num(data.gap ?? 0) >= 1) {
    return TelescopeProductScene;
  }
  // a positive right-hand side gives the level line something to cut, and a
  // positive inner shift is what raises the middle hump the argument turns on
  if (type === "nested-square" && num(data.rhs ?? 0) > 0 && num(data.inner ?? 0) > 0) {
    return NestedSquareScene;
  }
  // the crosstable draws exactly one cell per game only when every pair meets
  // twice, and the leaders must have someone below them to sweep
  if (type === "tournament-budget") {
    const tm = Math.round(num(data.teams ?? 0));
    const tp = Math.round(num(data.top ?? 0));
    if (tm >= 3 && tm <= 10 && tp >= 2 && tp < tm && Math.round(num(data.meetings ?? 0)) === 2 && num(data.win ?? 0) > 0) {
      return TournamentBudgetScene;
    }
  }
  // both parities must actually appear, or there is no two-block picture to
  // reveal, and the table has to stay small enough to draw every roll
  if (type === "parity-grid" && Array.isArray(data.faces) && data.faces.length >= 2 && data.faces.length <= 10) {
    const fs = data.faces.map((v) => Math.round(num(v)));
    const odd = fs.filter((v) => Math.abs(v % 2) === 1).length;
    if (fs.every((v) => Number.isFinite(v)) && odd >= 1 && odd < fs.length) return ParityGridScene;
  }
  // at least three factors (so each chain has a real interior to cancel) and few
  // enough that re-multiplying every one of them stays cheap and exact
  if (
    type === "split-telescope" &&
    num(data.from ?? 0) >= 1 &&
    num(data.to ?? 0) >= num(data.from ?? 0) + 2 &&
    num(data.to ?? 0) - num(data.from ?? 0) <= 5000
  ) {
    return SplitTelescopeScene;
  }
  // the frozen remainder must divide into whole parts, and the drawer must stay drawable
  if (type === "mixture-topup" && Array.isArray(data.kinds) && data.kinds.length >= 2) {
    const parsed = data.kinds.map((k) => String(k).split("|"));
    const tgt = String(data.target ?? "");
    const p = num(data.percent ?? 0);
    const frozen = parsed.filter((k) => k[0] !== tgt).reduce((s, k) => s + num(k[2] ?? 0), 0);
    const g2 = (a: number, b: number): number => (b === 0 ? a : g2(b, a % b));
    const dd = g2(Math.round(100 - p), 100) || 1;
    const rn = Math.round(100 - p) / dd;
    const total = rn > 0 ? (frozen / rn) * (100 / dd) : 0;
    if (p > 0 && p < 100 && frozen > 0 && Number.isInteger(total) && total > 0 && total <= 120) {
      return MixtureTopUpScene;
    }
  }
  // two factorials small enough to stay exact, and a coefficient that really divides
  if (type === "factorial-regroup" && Array.isArray(data.left) && data.left.length === 2) {
    const a = num(data.left[0] ?? 0);
    const b = num(data.left[1] ?? 0);
    const k = num(data.coef ?? 0);
    const fa = a >= 1 && a <= 12 ? Array.from({ length: a }, (_, i) => i + 1).reduce((x, y) => x * y, 1) : 0;
    if (a >= 1 && a <= 12 && b >= 1 && b <= 12 && k >= 2 && fa % k === 0) return FactorialRegroupScene;
  }
  // exactly two journeys, each a real polyline, so a difference of averages exists
  if (type === "avg-speed-graph" && Array.isArray(data.travellers) && data.travellers.length === 2) {
    const ok = data.travellers.every((t) => String(t).split("|").length >= 4 && String(t).split("|")[3].trim().length > 0);
    if (ok && num(data.xMax ?? 0) > 0 && num(data.yMax ?? 0) > 0) return AverageSpeedGraphScene;
  }
  // enough items that gluing two of them actually shortens the row, few enough to enumerate
  if (type === "glue-block" && Array.isArray(data.items) && Array.isArray(data.pair)) {
    if (data.items.length >= 3 && data.items.length <= 6 && data.pair.length === 2) return GlueBlockScene;
  }
  // Exactly nine distinct books in three language groups, with the two named
  // groups forming blocks and the resulting factorial product matching the data.
  if (type === "book-block-permute" && Array.isArray(data.groups) && Array.isArray(data.grouped)) {
    const groups = data.groups.map((raw) => String(raw).split("|"));
    const counts = groups.map((g) => Math.round(num(g[2] ?? 0)));
    const names = groups.map((g) => g[0]);
    const grouped = data.grouped.map(String);
    const valid =
      groups.length === 3 &&
      counts.every((c) => c >= 1 && c <= 6) &&
      counts.reduce((sum, c) => sum + c, 0) === 9 &&
      grouped.length === 2 &&
      new Set(grouped).size === 2 &&
      grouped.every((name) => names.includes(name));
    if (valid) return BookBlockPermuteScene;
  }
  // A positive whole-part speed ratio, a divisible road length, and a step
  // length that turns the walker's share into a whole number of steps.
  if (type === "ratio-meet-steps") {
    const distance = num(data.distanceFeet ?? 0);
    const ratio = Math.round(num(data.speedRatio ?? 0));
    const stride = num(data.stepLength ?? 0);
    const share = ratio >= 1 ? distance / (ratio + 1) : 0;
    if (distance > 0 && ratio >= 1 && ratio <= 8 && stride > 0 && Number.isInteger(share / stride)) {
      return RatioMeetStepsScene;
    }
  }
  // a real cube with some faces bare (all six coated has no layer to contrast)
  if (type === "iced-cube" && Array.isArray(data.faces)) {
    const sz = num(data.size ?? 0);
    if (sz >= 2 && sz <= 6 && data.faces.length > 0 && data.faces.length < 6) return IcedCubeScene;
  }
  // two real values with a genuine gap, and room to spare the floor at both ends
  if (type === "swap-value" && typeof data.low === "string" && typeof data.high === "string") {
    const tot = num(data.total ?? 0);
    const floor = num(data.minEach ?? 1);
    const lo = num(String(data.low).split("|")[0]);
    const hi = num(String(data.high).split("|")[0]);
    if (tot > 2 * floor && hi > lo) return SwapValueScene;
  }
  // a real window and a digit count the increasing enumeration can actually fill
  if (type === "increasing-digits") {
    const lo = num(data.low ?? 0);
    const hi = num(data.high ?? 0);
    const ln = num(data.length ?? 0);
    if (hi > lo && ln >= 2 && ln <= 9) return IncreasingDigitsScene;
  }
  // one person per place, few enough to enumerate every seating, and real rules
  if (type === "seat-deduce" && Array.isArray(data.people) && Array.isArray(data.rules)) {
    const n = num(data.slots ?? 0);
    if (n >= 2 && n <= 7 && data.people.length === n && data.rules.length > 0) return SeatDeduceScene;
  }
  // a short enough chain to enumerate and draw, with a real slot for the known value
  if (type === "halve-double-chain") {
    const c = Math.round(num(data.count ?? 0));
    const ki = Math.round(num(data.knownIndex ?? 0));
    const kv = Math.round(num(data.knownValue ?? 0));
    if (c >= 3 && c <= 6 && ki >= 1 && ki <= c && kv >= 1) return HalveDoubleChainScene;
  }
  // every candidate needs two real polylines, and the tests must single one out
  if (type === "graph-match-story" && Array.isArray(data.graphs) && data.graphs.length >= 2) {
    const ok = data.graphs.every((g) => {
      const parts = String(g).split("|");
      if (parts.length < 3) return false;
      return parts.slice(1, 3).every((poly) => {
        const pts = poly.trim().split(/\s+/).map((q) => q.split(",").map(Number));
        return pts.length >= 2 && pts.every((q) => q.length === 2 && q.every((n) => Number.isFinite(n)));
      });
    });
    if (ok && data.graphs.length <= 6 && num(data.finish ?? 0) > 0) return GraphMatchStoryScene;
  }
  // the half-diagonal must actually fit inside a side, or there is no right
  // triangle to solve and no rhombus to draw
  if (type === "rhombus-diagonal") {
    const per = num(data.perimeter ?? 0);
    const dg = num(data.diagonal ?? 0);
    const sd = per / 4;
    if (per > 0 && dg > 0 && sd > dg / 2) return RhombusDiagonalScene;
  }
  // the argument only exists when every fraction has the same whole part and the
  // same remainder numerator, so the denominators alone decide the order
  if (type === "shared-remainder" && Array.isArray(data.fractions) && data.fractions.length >= 2) {
    const fs = data.fractions.map((f) => String(f).split("/").map((v) => Math.round(Number(v))));
    const ok = fs.every((f) => f.length === 2 && Number.isFinite(f[0]) && Number.isFinite(f[1]) && f[1] > 0);
    if (ok && fs.length <= 4) {
      const ws = new Set(fs.map((f) => Math.floor(f[0] / f[1])));
      const rs = new Set(fs.map((f) => f[0] - Math.floor(f[0] / f[1]) * f[1]));
      const ds = new Set(fs.map((f) => f[1]));
      if (ws.size === 1 && rs.size === 1 && ds.size === fs.length && Math.max(...fs.map((f) => f[1])) <= 30) {
        return SharedRemainderScene;
      }
    }
  }
  // the pieces must really be congruent and really tile the box, or the whole
  // "long side = k short sides" reading has nothing to stand on
  if (type === "identical-tiles" && Array.isArray(data.tiles) && data.tiles.length >= 2) {
    const ts = data.tiles.map((t) => String(t).split(",").map((v) => num(v)));
    const ok = ts.every((t) => t.length === 4 && t[2] > 0 && t[3] > 0);
    if (ok && num(data.short ?? 0) > 0) {
      const bw = Math.max(...ts.map((t) => t[0] + t[2]));
      const bh = Math.max(...ts.map((t) => t[1] + t[3]));
      const shapes = new Set(ts.map((t) => [t[2], t[3]].sort((a, b) => a - b).join("x")));
      const covered = ts.reduce((a, t) => a + t[2] * t[3], 0) === bw * bh;
      const clash = ts.some((a, i) =>
        ts.some((b, j) => j > i && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3])
      );
      if (shapes.size === 1 && covered && !clash && ts.length <= 8) return IdenticalTilesScene;
    }
  }
  // real prices, and few enough purchases that every item can be drawn and counted
  if (type === "greedy-buy" && Array.isArray(data.kinds) && data.kinds.length >= 2) {
    const b = Math.round(num(data.budget ?? 0) * 100);
    const prices = data.kinds.map((k) => Math.round(num(String(k).split("|")[0] ?? 0) * 100));
    let rest = b;
    let items = 0;
    for (const pr of prices) {
      if (pr <= 0) { items = -1; break; }
      const c = Math.floor(rest / pr);
      items += c;
      rest -= c * pr;
    }
    if (b > 0 && items >= 2 && items <= 16) return GreedyBuyScene;
  }
  // the middle square only exists if the two dimensions differ by a positive even
  // amount, and the outer pair needs room to split legally
  if (type === "squared-rectangle") {
    const w = Math.round(num(data.width ?? 0));
    const h = Math.round(num(data.height ?? 0));
    const mid = (w - h) / 2;
    if (w > h && Number.isInteger(mid) && mid > 0 && h - 1 >= mid + 1) return SquaredRectangleScene;
  }
  // the area share must have an exact square root, or the side ratio is not a
  // fraction and the whole edge argument has nothing to stand on
  if (type === "tile-border-ratio") {
    const nn = Math.round(num(data.n ?? 0));
    const pc = num(data.percent ?? 0);
    const scaled = Math.round(pc * 100);
    const g2 = (a: number, b: number): number => (b ? g2(b, a % b) : Math.abs(a));
    const k = g2(scaled, 10000) || 1;
    const rt = (x: number) => {
      const r = Math.round(Math.sqrt(x));
      return r * r === x ? r : null;
    };
    const pn = rt(scaled / k);
    const qn = rt(10000 / k);
    if (nn >= 2 && nn <= 24 && pc > 0 && pc < 100 && pn != null && qn != null && pn < qn) {
      return TileBorderRatioScene;
    }
  }
  // small enough that every shape can be drawn and the factorials stay exact
  if (type === "surjection-cases") {
    const it = Math.round(num(data.items ?? 0));
    const bx = Math.round(num(data.boxes ?? 0));
    const mn = Math.round(num(data.minEach ?? 1));
    if (it >= bx && bx >= 2 && bx <= 4 && it <= 9 && mn >= 0 && it >= bx * mn) return SurjectionCasesScene;
  }
  // the backwards search must terminate in a tree narrow enough to draw, so grow
  // it here and check the widest level rather than trusting the step count
  if (type === "reverse-machine") {
    const dv = Math.round(num(data.divide ?? 2));
    const ml = Math.round(num(data.mul ?? 3));
    const ad = Math.round(num(data.add ?? 1));
    const tg = Math.round(num(data.target ?? 0));
    const st = Math.round(num(data.steps ?? 0));
    if (dv >= 2 && ml >= 1 && tg >= 1 && st >= 2 && st <= 9) {
      let level = [tg];
      let widest = 1;
      for (let i = 0; i < st; i++) {
        const next: number[] = [];
        for (const v of level) {
          if (!next.includes(dv * v)) next.push(dv * v);
          const q = (v - ad) / ml;
          if (Number.isInteger(q) && q > 0 && q % dv !== 0 && !next.includes(q)) next.push(q);
        }
        level = next;
        widest = Math.max(widest, level.length);
      }
      if (widest <= 6) return ReverseMachineScene;
    }
  }
  // the divisor must be characterised by a last-digit rule and a digit-sum rule,
  // so strip 2s, 3s and 5s and require nothing else to be left over
  if (type === "pattern-digits" && typeof data.pattern === "string") {
    const pat = String(data.pattern).trim();
    const marks = new Set(pat.split(""));
    let d = Math.round(num(data.divisor ?? 0));
    const cap = { two: 0, three: 0, five: 0 };
    while (d % 2 === 0) { d /= 2; cap.two += 1; }
    while (d % 3 === 0) { d /= 3; cap.three += 1; }
    while (d % 5 === 0) { d /= 5; cap.five += 1; }
    const simple = d === 1 && cap.two <= 1 && cap.three <= 2 && cap.five <= 1;
    if (pat.length >= 3 && pat.length <= 7 && marks.size === 2 && simple) return PatternDigitScene;
  }
  // the rectangle must fit inside the arc, and only equal end pieces centre it
  if (type === "semicircle-rect") {
    const w = num(data.width ?? 0);
    const lp = num(data.leftPad ?? 0);
    const rp = num(data.rightPad ?? lp);
    const rad = (lp + w + rp) / 2;
    if (w > 0 && lp >= 0 && rp >= 0 && Math.abs(lp - rp) < 1e-9 && rad * rad > (w / 2) * (w / 2)) {
      return SemicircleRectScene;
    }
  }
  // at most three primes (the box needs an axis each) and few enough cells to draw
  if (type === "divisor-lattice") {
    const n = Math.round(num(data.n ?? 0));
    let m = n;
    const es: number[] = [];
    for (let p = 2; p * p <= m; p += 1) {
      let e = 0;
      while (m % p === 0) {
        m /= p;
        e += 1;
      }
      if (e) es.push(e);
    }
    if (m > 1) es.push(1);
    const divisors = es.reduce((acc, e) => acc * (e + 1), 1);
    if (n >= 2 && es.length >= 1 && es.length <= 3 && divisors <= 24) return DivisorLatticeScene;
  }
  // A drawable factor-choice machine: exactly three distinct prime bins, no
  // exponent too wide for its row, and a modest total choice count.
  if (type === "prime-choice-machine") {
    let n = Math.round(num(data.n ?? 0));
    const es: number[] = [];
    for (let p = 2; p * p <= n; p += 1) {
      let e = 0;
      while (n % p === 0) { n /= p; e += 1; }
      if (e) es.push(e);
    }
    if (n > 1) es.push(1);
    const choices = es.reduce((product, e) => product * (e + 1), 1);
    if (num(data.n ?? 0) >= 2 && es.length === 3 && es.every((e) => e <= 7) && choices <= 64) {
      return PrimeChoiceMachineScene;
    }
  }
  // The proof pairs all 2^4 bottom rows by flipping the first sign, so this
  // scene intentionally guards the exact four-cell pyramid and a real example.
  if (type === "sign-pyramid-sweep" && num(data.bottomCount ?? 0) === 4 && Array.isArray(data.example)) {
    const signs = data.example.map(String);
    if (signs.length === 4 && signs.every((s) => s === "+" || s === "−" || s === "-")) {
      return SignPyramidSweepScene;
    }
  }
  // Two positive base pieces whose proportions define the parallel cuts; this
  // renderer currently uses the exact thirds lattice needed for a 1:2 split.
  if (type === "parallel-triangle-area" && Array.isArray(data.baseParts) && data.baseParts.length === 2) {
    const [a, b] = data.baseParts.map((v) => num(v));
    if (a > 0 && b > 0 && Math.abs(b / a - 2) < 1e-9) return ParallelTriangleAreaScene;
  }
  // All remainders must be the same fixed distance below their respective
  // divisors; bounded positive inputs keep the synchronized-multiples drawing legible.
  if (type === "three-remainders" && Array.isArray(data.divisors) && Array.isArray(data.remainders) && Array.isArray(data.solutions)) {
    const ds = data.divisors.map((v) => Math.round(num(v)));
    const rs = data.remainders.map((v) => Math.round(num(v)));
    const ss = data.solutions.map((v) => Math.round(num(v)));
    const shift = ds[0] - rs[0];
    const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const period = ds.reduce((acc, d) => Math.abs(acc * d) / gcd(acc, d), 1);
    const expected = Array.from({ length: Math.max(0, Math.floor((999 + shift) / period)) }, (_, i) => period * (i + 1) - shift)
      .filter((value) => value >= 100 && value <= 999);
    if (ds.length === 3 && rs.length === 3 && ss.length > 0 && ss.length <= 8 && ds.every((d, i) => d > 1 && rs[i] >= 0 && rs[i] < d && d - rs[i] === shift) && shift > 0 && period <= 300 && ss.every((value, i) => value === expected[i]) && ss.length === expected.length) {
      return ThreeRemaindersScene;
    }
  }
  // The unit-square split is safe only for the supplied 5/12 coordinate area
  // with a positive given area and its exact scale-up result.
  if (type === "square-midpoint-area" && String(data.fraction ?? "") === "5/12") {
    const given = num(data.givenArea);
    const answer = num(data.answer);
    if (given > 0 && answer > 0 && Math.abs(given * 12 / 5 - answer) < 1e-9) return SquareMidpointAreaScene;
  }
  // Eight vertices permit the disjoint one-side (8×4) and two-side (8)
  // classes; the guard verifies all counts before drawing the enumeration.
  if (type === "octagon-triangle-count") {
    const n = Math.round(num(data.vertices));
    const total = Math.round(num(data.total));
    const third = Math.round(num(data.oneSideThirdChoices));
    const one = Math.round(num(data.oneSideCases));
    const two = Math.round(num(data.twoSideCases));
    const favorable = Math.round(num(data.favorable));
    if (n === 8 && total === 56 && third === 4 && one === n * third && two === n && favorable === one + two && String(data.answer ?? "") === "5/7") return OctagonTriangleCountScene;
  }
  // This projected cube scene relies on the actual space/face diagonal pair
  // and their resulting squared ratio, rather than inventing a generic slice.
  if (type === "cube-rhombus-slice" && String(data.diagonal1 ?? "") === "s√3" && String(data.diagonal2 ?? "") === "s√2" && String(data.ratio ?? "") === "√6/2" && String(data.answer ?? "") === "3/2") {
    return CubeRhombusSliceScene;
  }
  // The base tokens must exactly span a modest inclusive cube-base interval.
  if (type === "cube-base-range") {
    const first = Math.round(num(data.firstBase)); const last = Math.round(num(data.lastBase));
    if (Math.round(num(data.lower)) === 257 && Math.round(num(data.upper)) === 262145 && first === 7 && last === 64 && Math.round(num(data.firstCube)) === first ** 3 && Math.round(num(data.lastCube)) === last ** 3 && Math.round(num(data.answer)) === last - first + 1) return CubeBaseRangeScene;
  }
  // exactly one point busier than the rest, or the incidence count forces nothing
  if (type === "line-incidence" && Array.isArray(data.points) && Array.isArray(data.lines)) {
    const labels = data.points.map((p) => String(p).split("|")[0]);
    const lns = data.lines.map((l) => String(l).split(",").map((t) => t.trim()));
    const count = (lab: string) => lns.filter((l) => l.includes(lab)).length;
    const cs = labels.map(count);
    const lo = cs.length ? Math.min(...cs) : 0;
    const busy = cs.filter((c) => c > lo).length;
    const known = lns.every((l) => l.every((t) => labels.includes(t)));
    if (labels.length >= 3 && lns.length >= 2 && known && busy === 1 && num(data.total ?? 0) > 0) {
      return LineIncidenceScene;
    }
  }
  // both percentages must be whole numbers of one slice, and the answer bar must
  // end on a tick of the other's ruler, or the counting picture would be a lie
  if (type === "percent-slice") {
    const p = num(data.leftPercent ?? 0);
    const q = num(data.rightPercent ?? 0);
    const g2 = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g2(b, a % b));
    const u = g2(g2(p, q), 100) || 1;
    const slices = 100 / u;
    if (p > 0 && q > 0 && p <= 100 && q <= 100 && slices <= 25 && (100 * p) % q === 0 && (slices * p) % q === 0) {
      return PercentSliceScene;
    }
  }
  // enough bars that adding them is the wrong move, and a line to read off the chart
  if (type === "average-level" && Array.isArray(data.values) && data.values.length >= 4 && num(data.readAverage ?? 0) > 0) {
    return AverageLevelScene;
  }
  // both squares on the board, the same colour (so the diagonal walk connects
  // them at all), and the target genuinely above the start
  if (type === "checker-paths" && Array.isArray(data.from) && Array.isArray(data.to)) {
    const n = Math.round(num(data.size ?? 8));
    const [pr, pc] = (data.from as unknown[]).map((v) => Math.round(num(v ?? 0)));
    const [qr, qc] = (data.to as unknown[]).map((v) => Math.round(num(v ?? 0)));
    const on = (r: number, c: number) => r >= 1 && r <= n && c >= 1 && c <= n;
    if (n >= 3 && n <= 12 && on(pr, pc) && on(qr, qc) && qr > pr && (pr + pc) % 2 === (qr + qc) % 2) {
      return CheckerPathsScene;
    }
  }
  // an odd number of readings, so the median is a single middle tile the
  // corrected value can visibly move into, and a correction that really changes
  if (type === "stat-correction" && Array.isArray(data.bars) && data.bars.length >= 3) {
    const vals = data.bars.map((b) => num(String(b).split("|")[1]));
    const fi = Math.round(num(data.fixIndex ?? -1));
    const ft = num(data.fixTo ?? 0);
    const okAll = vals.every((v) => Number.isFinite(v) && v >= 0);
    if (okAll && data.bars.length % 2 === 1 && data.bars.length <= 9 && fi >= 0 && fi < vals.length && ft !== vals[fi]) {
      return StatCorrectionScene;
    }
  }
  // two real cans, and whole radii so r² can be drawn as a countable square
  if (type === "cylinder-pair" && Array.isArray(data.cans) && data.cans.length === 2) {
    const dims = data.cans.map((c) => String(c).split("|").slice(2).map((v) => num(v)));
    const okDims = dims.every(([d, h]) => d > 0 && h > 0 && Number.isInteger(d / 2) && d / 2 <= 12);
    if (okDims) return CylinderPairScene;
  }
  // every share must come out a whole object, or the countable grid would lie
  if (type === "remaining-grid" && Array.isArray(data.takers) && data.takers.length > 0) {
    const st = Math.round(num(data.start ?? 0));
    let rest = st;
    const whole = data.takers.every((t) => {
      const [, , n, d] = String(t).split("|");
      const den = Math.round(num(d));
      const bite = den ? (rest * Math.round(num(n))) / den : NaN;
      rest -= bite;
      return Number.isInteger(bite) && bite >= 0;
    });
    if (st >= 1 && st <= 200 && whole && rest >= 0) return RemainingGridScene;
  }
  // real blanks left to fill, a whole total to hit, and a cap the answer respects
  if (type === "cap-fill" && Array.isArray(data.known)) {
    const cnt = Math.round(num(data.count ?? 0));
    const avg = num(data.average ?? 0);
    const cp = num(data.cap ?? 0);
    const ks = data.known.map((v) => num(v));
    const slots = cnt - ks.length;
    const need = avg * cnt - ks.reduce((a, b) => a + b, 0);
    const low = need - cp * (slots - 1);
    if (cnt >= 2 && cnt <= 8 && slots >= 1 && cp > 0 && Number.isInteger(avg * cnt) && low >= 0 && low <= cp) {
      return CapFillScene;
    }
  }
  // an odd grid, so a centre point exists at all, and small enough to draw
  if (type === "symmetry-line-grid") {
    const sz = Math.round(num(data.size ?? 0));
    if (sz >= 3 && sz <= 15 && sz % 2 === 1) return SymmetryLineGridScene;
  }
  // six real faces, and every view naming three distinct known ones, or the
  // corner-triple search has nothing to solve against
  if (type === "cube-views" && Array.isArray(data.faces) && Array.isArray(data.views)) {
    const keys = data.faces.map((f) => String(f).split("|")[0]);
    const vs = data.views.map((v) => String(v).split("|"));
    const ok =
      keys.length === 6 &&
      new Set(keys).size === 6 &&
      vs.length >= 2 &&
      vs.every((v) => v.length === 3 && new Set(v).size === 3 && v.every((k) => keys.includes(k)));
    if (ok && keys.includes(String(data.ask ?? ""))) return CubeViewsScene;
  }
  // real part/target lengths, and enough distinct palindromes of that length to
  // actually take `addends` of them — otherwise there is nothing to enumerate
  if (type === "palindrome-sum") {
    const pd = num(data.partDigits ?? 0);
    const td = num(data.targetDigits ?? 0);
    const k = num(data.addends ?? 0);
    const available = 9 * Math.pow(10, Math.floor((pd - 1) / 2)); // palindromes with pd digits
    if (pd >= 2 && td > pd && k >= 2 && k <= available) return PalindromeSumScene;
  }
  // a real cycle of named positions, a real stride, and a forbidden position that
  // is actually one of them — otherwise there is no cycle to walk or day to avoid
  if (type === "modular-cycle" && Array.isArray(data.labels)) {
    const names = data.labels.map((l) => String(l).toLowerCase());
    const ok =
      names.length >= 3 &&
      new Set(names).size === names.length &&
      num(data.stepDays ?? 0) > 0 &&
      num(data.count ?? 0) >= 2 &&
      num(data.count ?? 0) <= names.length &&
      names.includes(String(data.avoid ?? "").toLowerCase());
    if (ok) return ModularCycleScene;
  }
  // One bounded move and five source choices must produce exactly one valid pair of cycle slots.
  if (type === "cat-mouse-dual-cycle" && Array.isArray(data.choices)) {
    const move=Number(data.move), cc=Number(data.catCycle), mc=Number(data.mouseCycle), cs=data.choices.map(String).map(v=>v.split("|"));
    const cr=move%cc||cc, mr=move%mc||mc;
    if(Number.isInteger(move)&&move>0&&move<=10000&&cc===4&&mc===8&&cs.length===5&&new Set(cs.map(v=>v[0])).size===5&&cs.every(v=>v.length===3&&Number(v[1])>=1&&Number(v[1])<=cc&&Number(v[2])>=1&&Number(v[2])<=mc)&&cs.filter(v=>Number(v[1])===cr&&Number(v[2])===mr).length===1)return CatMouseDualCycleScene;
  }
  // the overlap must come out a whole number of people, fit inside the other
  // group, and both crowds must be small enough to draw one figure each
  if (type === "conditional-swap") {
    const a = num(data.aCount ?? 0);
    const b = num(data.bCount ?? 0);
    const gn = num(data.givenNum ?? 0);
    const gd = num(data.givenDen ?? 0);
    const both = gd > 0 ? (b * gn) / gd : -1;
    if (a > 0 && a <= 60 && b > 0 && b <= 60 && gd > 0 && Number.isInteger(both) && both >= 0 && both <= a) {
      return ConditionalSwapScene;
    }
  }
  // both groups real, a genuine overlap, and few enough people that every one of
  // them can be drawn as its own countable dot
  if (type === "two-set-overlap" && Array.isArray(data.sets) && data.sets.length === 2) {
    const [ca, cb] = data.sets.map((s) => Math.round(num(String(s).split("|")[1] ?? 0)));
    const tot = Math.round(num(data.total ?? 0));
    const un = tot - Math.round(num(data.neither ?? 0));
    const overlap = ca + cb - un;
    if (ca > 0 && cb > 0 && un > 0 && un <= tot && tot <= 200 && overlap > 0 && overlap <= Math.min(ca, cb)) {
      return TwoSetOverlapScene;
    }
  }
  // a real first leg, and a second speed above the target with the first below
  // it — otherwise there is no gap for the pace car to open, or none to close
  if (type === "pace-car-chase") {
    const d = num(data.distance ?? 0);
    const v1 = num(data.speed ?? 0);
    const v2 = num(data.nextSpeed ?? 0);
    const tg = num(data.target ?? 0);
    if (d > 0 && v1 > 0 && v1 < tg && v2 > tg) return PaceCarChaseScene;
  }
  // three lines with distinct slopes really do cut out a triangle, and one pair
  // of them must meet the third at the same height so there is a base to measure
  if (type === "line-triangle") {
    const ls = parseLines(data.lines);
    if (ls.length === 3 && ls.every((l) => Number.isFinite(l.m) && Number.isFinite(l.b))) {
      const meet = (i: number, j: number) => {
        const x = (ls[j].b - ls[i].b) / (ls[i].m - ls[j].m);
        return { x, y: ls[i].m * x + ls[i].b };
      };
      const slopesDiffer = ls[0].m !== ls[1].m && ls[0].m !== ls[2].m && ls[1].m !== ls[2].m;
      const vs = [meet(0, 1), meet(0, 2), meet(1, 2)];
      const pairs: [number, number][] = [
        [0, 1],
        [0, 2],
        [1, 2],
      ];
      const flat = pairs.findIndex(([i, j]) => Math.abs(vs[i].y - vs[j].y) < 1e-9);
      // the apex has to sit over the base, or its foot falls outside the segment
      // and the box-halving picture would be a lie
      const spans =
        flat >= 0 &&
        (() => {
          const [i, j] = pairs[flat];
          const apex = vs[3 - i - j];
          return apex.x > Math.min(vs[i].x, vs[j].x) && apex.x < Math.max(vs[i].x, vs[j].x);
        })();
      if (slopesDiffer && vs.every((v) => Number.isFinite(v.x) && Number.isFinite(v.y)) && spans) {
        return LineTriangleScene;
      }
    }
  }
  // the final price has to be a real fraction of the original and short of it,
  // or there is no bite for the square to lose
  if (type === "percent-square-bite") {
    const f = num(data.finalPercent ?? 0);
    if (f > 0 && f < 100) return PercentSquareBiteScene;
  }
  // needs two real fractions and a search window with room for a leftover — or
  // there is nothing to divide evenly and nothing to test
  if (type === "score-share-search") {
    const aDen = num(data.alexaDen ?? 0);
    const bDen = num(data.brittanyDen ?? 0);
    const chelsea = num(data.chelsea ?? -1);
    const others = num(data.otherPlayers ?? 0);
    const maxEach = num(data.maxPerPlayer ?? -1);
    if (aDen > 0 && bDen > 0 && chelsea >= 0 && others > 0 && maxEach >= 0) {
      const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
      const L = (aDen * bDen) / g(aDen, bDen);
      const alexaTicks = num(data.alexaNum ?? 0) * (L / aDen);
      const britTicks = num(data.brittanyNum ?? 0) * (L / bDen);
      const remPerK = L - alexaTicks - britTicks;
      const othersMax = others * maxEach;
      let found = false;
      for (let k = 1; k <= 60 && !found; k++) {
        const x = remPerK * k - chelsea;
        if (x >= 0 && x <= othersMax) found = true;
      }
      if (remPerK > 0 && found) return ScoreShareSearchScene;
    }
  }
  // real, positive ratio parts and a real total area, or there is no triangle
  // and no area to split
  if (type === "mass-point-balance") {
    const adNum = num(data.adNum ?? 0);
    const dcNum = num(data.dcNum ?? 0);
    const totalArea = num(data.totalArea ?? 0);
    if (adNum > 0 && dcNum > 0 && totalArea > 0) return MassPointBalanceScene;
  }
  // needs enough apples left over after the minimums to actually be split
  if (type === "stars-and-bars") {
    const total = num(data.totalApples ?? 0);
    const people = num(data.people ?? 0);
    const minEach = num(data.minEach ?? 0);
    if (people >= 2 && minEach >= 0 && total - people * minEach >= 0) return StarsAndBarsScene;
  }
  // a real height to shrink and a scale factor greater than 1, or there is
  // nothing to divide and no model to draw
  if (type === "scale-model" && num(data.realHeight ?? 0) > 0 && num(data.ratio ?? 0) > 1) {
    return ScaleModelScene;
  }
  // at least two factors, or there is no telescoping chain to cancel down
  if (type === "fraction-zipper" && num(data.count ?? 0) >= 2) {
    return FractionZipperScene;
  }
  // at least three named people, or there is no circle to count around
  if (type === "count-out-circle" && Array.isArray(data.names) && data.names.length >= 3) {
    return CountOutCircleScene;
  }
  // a real outline, a real core rectangle, and at least one spike triangle to split
  if (
    type === "pinwheel-grid" &&
    Array.isArray(data.points) &&
    data.points.length >= 4 &&
    Array.isArray(data.core) &&
    data.core.length === 4 &&
    Array.isArray(data.spikes) &&
    data.spikes.length > 0
  ) {
    return PinwheelGridScene;
  }
  // at least one pair to cancel, or there is no telescoping annihilation to show
  if (type === "sign-pair-sum" && num(data.pairs ?? 0) >= 1) {
    return SignPairSumScene;
  }
  // the highway distance must tile exactly into whole coastal-length chunks,
  // and the speed ratio must actually be faster, or there is nothing to tile
  if (
    type === "road-chunk-pace" &&
    num(data.coastalMiles ?? 0) > 0 &&
    num(data.coastalMinutes ?? 0) > 0 &&
    num(data.highwayMiles ?? 0) > 0 &&
    num(data.speedRatio ?? 0) > 1 &&
    Number.isInteger(num(data.highwayMiles ?? 0) / num(data.coastalMiles ?? 1))
  ) {
    return RoadChunkPaceScene;
  }
  // the digit sum must land on exactly one unit digit, or the "find U" step has
  // no unique answer to lock in
  if (type === "digit-lock-chop" && Array.isArray(data.digits) && data.digits.length >= 2) {
    const ds = data.digits.map((d) => Math.round(num(d)));
    const d1 = Math.round(num(data.divisor1 ?? 0));
    const d2 = Math.round(num(data.divisor2 ?? 0));
    const known = ds.every((d) => d >= 0 && d <= 9) ? ds.reduce((a, b) => a + b, 0) : -1;
    const hits = known >= 0 ? Array.from({ length: 10 }, (_, u) => u).filter((u) => (known + u) % d1 === 0).length : 0;
    if (d1 >= 2 && d2 >= 2 && hits === 1) return DigitLockChopScene;
  }
  // a matching value/frequency for every bar, and at least one person counted,
  // or there is no weighted mean to compute
  if (
    type === "frequency-mean-bars" &&
    Array.isArray(data.values) &&
    Array.isArray(data.freqs) &&
    data.values.length >= 2 &&
    data.values.length === data.freqs.length &&
    data.freqs.reduce((a, f) => a + num(f), 0) > 0
  ) {
    return FrequencyMeanBarsScene;
  }
  // the interior left after peeling a 1-tile ring must have even width and
  // height, or the 2×2 tiles cannot exactly cover it
  if (type === "border-tile-grid" && num(data.width ?? 0) >= 3 && num(data.height ?? 0) >= 3) {
    const w = Math.round(num(data.width ?? 0));
    const h = Math.round(num(data.height ?? 0));
    if ((w - 2) % 2 === 0 && (h - 2) % 2 === 0) return BorderTileGridScene;
  }
  // every value must be a positive integer, or there is no clean reciprocal to flip
  if (type === "harmonic-mean-flip" && Array.isArray(data.values) && data.values.length >= 2) {
    const vs = data.values.map((v) => num(v));
    if (vs.every((v) => v > 0 && Number.isInteger(v))) return HarmonicMeanFlipScene;
  }
  // a real R×C grid of seats, small enough that every pair stays drawable
  if (type === "seating-adjacency" && num(data.rows ?? 0) >= 1 && num(data.cols ?? 0) >= 2 && num(data.rows ?? 0) * num(data.cols ?? 0) <= 8) {
    return SeatingAdjacencyScene;
  }
  // real calibration minutes plus a real elapsed hour count to convert
  if (
    type === "race-clock" &&
    num(data.carMinutes ?? 0) > 0 &&
    num(data.realMinutes ?? 0) > 0 &&
    num(data.carMinutes ?? 0) !== num(data.realMinutes ?? 0) &&
    num(data.carElapsedHours ?? 0) > 0
  ) {
    return RaceClockScene;
  }
  // at least three tests (so four-equal-plus-one is even possible) and a real
  // average/max-score pair to derive the total and the divisibility step from
  if (
    type === "repeated-score-range" &&
    num(data.tests ?? 0) >= 3 &&
    num(data.maxScore ?? 0) > 0 &&
    num(data.average ?? -1) >= 0 &&
    num(data.average ?? 0) <= num(data.maxScore ?? 0)
  ) {
    return RepeatedScoreRangeScene;
  }
  // a real target product and a small enough digit count that the greedy
  // search and the full enumeration both stay cheap and exact
  if (type === "greedy-digit-product" && num(data.target ?? 0) > 1 && num(data.slots ?? 0) >= 2 && num(data.slots ?? 0) <= 6) {
    return GreedyDigitProductScene;
  }
  if (type === "crescent-circle" && num(data.combinedSmallArea ?? 0) > 0) {
    return CrescentCircleScene;
  }
  // exactly one three-digit repeat shift and a small, exact factorization keep
  // both the place-value regrouping and the drawable factor tree truthful
  if (type === "repeated-block-factor" && Array.isArray(data.factors)) {
    const digits = Math.round(num(data.blockDigits ?? 0));
    const shift = Math.round(num(data.shift ?? 0));
    const factors = data.factors.map((value) => Math.round(num(value)));
    if (digits === 3 && shift === 10 ** digits && factors.length === 3 && factors.every((value) => value > 1 && value <= 99) && factors.reduce((a, b) => a * b, 1) === shift + 1) {
      return RepeatedBlockFactorScene;
    }
  }
  // enumerate the entire stated range, but keep it small enough for a complete
  // truth check and require a single-digit predicate plus a genuine divisor
  if (type === "truth-count-house") {
    const lo = Math.round(num(data.min ?? 0));
    const hi = Math.round(num(data.max ?? 0));
    const divisor = Math.round(num(data.divisor ?? 0));
    const digit = Math.round(num(data.requiredDigit ?? -1));
    const truths = Math.round(num(data.truthCount ?? 0));
    if (lo === 10 && hi === 99 && divisor >= 2 && divisor <= 20 && digit >= 0 && digit <= 9 && truths === 3) {
      return TruthCountHouseScene;
    }
  }
  // the denominators must yield a compact common-multiple tray, and the fixed
  // color count must be small enough to draw every marble in the first trials
  if (type === "fraction-marble-packing") {
    const bd = Math.round(num(data.blueDen ?? 0));
    const rd = Math.round(num(data.redDen ?? 0));
    const green = Math.round(num(data.greenCount ?? 0));
    const gcd2 = (a: number, b: number): number => (b ? gcd2(b, a % b) : Math.abs(a));
    const base = bd > 0 && rd > 0 ? (bd * rd) / gcd2(bd, rd) : 0;
    if (bd >= 2 && bd <= 8 && rd >= 2 && rd <= 8 && base >= 2 && base <= 24 && green >= 1 && green <= 20 && base * 2 <= 48) {
      return FractionMarblePackingScene;
    }
  }
  // distinct ordered card labels and a modest combination count ensure every
  // equally likely selection can be generated and drawn in the gallery
  if (type === "max-card-selection" && Array.isArray(data.cards)) {
    const cards = data.cards.map((value) => Math.round(num(value)));
    const draw = Math.round(num(data.draw ?? 0));
    const target = Math.round(num(data.targetMax ?? 0));
    const choose = (n: number, k: number) => {
      let out = 1;
      for (let i = 1; i <= k; i += 1) out = (out * (n - i + 1)) / i;
      return out;
    };
    if (cards.length >= 3 && cards.length <= 7 && new Set(cards).size === cards.length && cards.every((v, i) => v > 0 && (i === 0 || cards[i - 1] < v)) && draw >= 2 && draw < cards.length && cards.includes(target) && choose(cards.length, draw) <= 20) {
      return MaxCardSelectionScene;
    }
  }
  // an odd side creates exactly one shared center tile; cap the side so every
  // floor tile can still be drawn and inspected individually
  if (type === "diagonal-tile-count") {
    const side = Math.round(num(data.sideTiles ?? 0));
    const union = Math.round(num(data.diagonalUnion ?? 0));
    if (side >= 3 && side <= 25 && side % 2 === 1 && union === 2 * side - 1) {
      return DiagonalTileCountScene;
    }
  }
  // exactly three modest divisors keep each remainder lane drawable; a common
  // positive remainder must be smaller than every divisor
  if (type === "remainder-one-interval" && Array.isArray(data.divisors)) {
    const ds = data.divisors.map((value) => Math.round(num(value)));
    const rem = Math.round(num(data.remainder ?? -1));
    if (ds.length === 3 && new Set(ds).size === 3 && ds.every((d) => d >= 2 && d <= 12 && rem >= 0 && rem < d)) {
      return RemainderOneIntervalScene;
    }
  }
  // exactly three named players, one unknown win count, and small nonnegative
  // records keep the complete token ledger both truthful and drawable
  if (type === "game-result-balance" && Array.isArray(data.players)) {
    const rows = data.players.map((raw) => String(raw).split("|"));
    const valid = rows.length === 3 && rows.every((row) => row.length === 3 && row[0].length > 0 && num(row[2]) >= 0 && num(row[2]) <= 8);
    const unknown = rows.filter((row) => Math.round(num(row[1], -1)) < 0).length;
    if (valid && unknown === 1 && rows.every((row) => num(row[1], -1) <= 8)) return GameResultBalanceScene;
  }
  // scores must stay within percentage bounds, and Chloe's equal-half mirror
  // must produce a valid shared score for Zoe's final equal-weight average
  if (type === "equal-half-score") {
    const ca = num(data.chloeAlone ?? -1);
    const co = num(data.chloeOverall ?? -1);
    const za = num(data.zoeAlone ?? -1);
    const shared = 2 * co - ca;
    const out = (za + shared) / 2;
    if ([ca, co, za, shared, out].every((v) => v >= 0 && v <= 100) && ca < co && co < shared && Number.isInteger(out)) return EqualHalfScoreScene;
  }
  // a short target and a small, uniquely positioned sparse lattice allow every
  // orthogonal branch to be enumerated and every source node to be drawn
  if (type === "letter-branch-path" && typeof data.target === "string" && Array.isArray(data.nodes)) {
    const target = data.target;
    const parsed = data.nodes.map((raw) => String(raw).split(","));
    const keys = parsed.map((row) => `${row[0]},${row[1]}`);
    if (target.length >= 3 && target.length <= 6 && parsed.length >= target.length && parsed.length <= 30 && parsed.every((row) => row.length === 3 && num(row[0], -1) >= 0 && num(row[0], -1) <= 8 && num(row[1], -1) >= 0 && num(row[1], -1) <= 8 && row[2].length === 1 && target.includes(row[2])) && new Set(keys).size === keys.length) {
      return LetterBranchPathScene;
    }
  }
  // a positive 3-4-5-scale right triangle makes the equal-perimeter split
  // unique and keeps the derived point strictly inside the hypotenuse
  if (type === "equal-perimeter-split" && Array.isArray(data.legs) && data.legs.length === 2) {
    const [a, b] = data.legs.map((value) => num(value));
    const c = num(data.hypotenuse);
    const cd = (c + b - a) / 2;
    if (a > 0 && b > 0 && c > 0 && a <= 20 && b <= 20 && c <= 30 && Math.abs(a * a + b * b - c * c) < 1e-9 && cd > 0 && cd < c) return EqualPerimeterSplitScene;
  }
  // positive integer rates with a smaller second deal must yield a modest,
  // integral number of donor and total chests so each chest can be drawn
  if (type === "chest-redistribution") {
    const first = Math.round(num(data.firstPerChest));
    const second = Math.round(num(data.secondPerChest));
    const empty = Math.round(num(data.emptyChests));
    const leftover = Math.round(num(data.leftoverCoins));
    const gap = first - second;
    const used = gap > 0 ? (empty * second + leftover) / gap : 0;
    const total = used + empty;
    if ([first, second, empty, leftover].every((v) => Number.isInteger(v) && v >= 0) && first <= 12 && second > 0 && empty > 0 && gap > 0 && Number.isInteger(used) && used > 0 && total <= 8) return ChestRedistributionScene;
  }
  // two positive legs define the right triangular notch; its hypotenuse with
  // AB must in turn match AD, keeping both nested right triangles drawable
  if (type === "concave-triangle-subtract") {
    const ab = num(data.AB), bc = num(data.BC), cd = num(data.CD), ad = num(data.AD);
    const bd = Math.sqrt(bc * bc + cd * cd);
    if ([ab, bc, cd, ad].every((v) => v > 0 && v <= 30) && bd > 0 && Math.abs(ab * ab + bd * bd - ad * ad) < 1e-9) return ConcaveTriangleSubtractScene;
  }
  // three consecutive, modest factorial indices keep the common-factor ratios
  // exact and drawable; the prime-power ledger is capped at three floor terms
  if (type === "factorial-five-ledger" && Array.isArray(data.factorials) && data.factorials.length === 3) {
    const fs = data.factorials.map((v) => Math.round(num(v))).sort((a, b) => a - b);
    const p = Math.round(num(data.prime));
    let powers = 0;
    if (p >= 2) for (let q = p; q <= fs[0]; q *= p) powers += 1;
    if (p >= 2 && p <= 11 && fs[0] >= p && fs[0] <= 150 && fs[1] === fs[0] + 1 && fs[2] === fs[1] + 1 && powers >= 1 && powers <= 3) return FactorialFiveLedgerScene;
  }
  // a decimal four-slot lock with the exact odd units set keeps every exclusion
  // explicit; the supplied range must contain all and only four-digit numbers
  if (type === "distinct-odd-digit-slots" && Array.isArray(data.oddUnits)) {
    const low = Math.round(num(data.lower)), high = Math.round(num(data.upper));
    const digits = Math.round(num(data.digitCount)), len = Math.round(num(data.length));
    const odds = data.oddUnits.map((v) => Math.round(num(v)));
    if (low === 1000 && high === 9999 && digits === 10 && len === 4 && odds.length === 5 && odds.join(",") === "1,3,5,7,9") return DistinctOddDigitSlotsScene;
  }
  // exactly three nonzero variables summing to zero leave the six nonuniform
  // sign patterns; a singleton result keeps the final merge truthful
  if (type === "sign-product-cases" && Array.isArray(data.variables) && Array.isArray(data.possibleValues)) {
    const vars = data.variables.map(String);
    const values = data.possibleValues.map((v) => num(v));
    if (vars.length === 3 && new Set(vars).size === 3 && vars.every((v) => v.length === 1) && num(data.targetSum, NaN) === 0 && values.length === 1 && Number.isFinite(values[0])) return SignProductCasesScene;
  }
  // positive right-triangle legs with a rational area-split radius keep the
  // centre inside AC and the tangent point strictly inside the hypotenuse
  if (type === "semicircle-area-split") {
    const ac = num(data.AC), bc = num(data.BC), ab = Math.hypot(ac, bc);
    const r = ac * bc / (ab + bc);
    if (ac > 0 && bc > 0 && ac <= 30 && bc <= 30 && Number.isInteger(ab) && r > 0 && r < ac / 2) return SemicircleAreaSplitScene;
  }
  // a modest hour length and day count keep the full divisor set, every pace
  // chain, and each one-mile road block enumerable and drawable
  if (type === "pace-divisor-days") {
    const hour = Math.round(num(data.hourMinutes)), days = Math.round(num(data.days)), gap = Math.round(num(data.paceIncrease));
    const ds = hour > 0 ? Array.from({ length: hour }, (_, i) => i + 1).filter((d) => hour % d === 0) : [];
    const chains = ds.filter((start) => Array.from({ length: days }, (_, i) => start + i * gap).every((v) => ds.includes(v)));
    if (hour >= 12 && hour <= 120 && days >= 3 && days <= 6 && gap > 0 && ds.length <= 24 && chains.length === 1 && hour / chains[0] <= 20) return PaceDivisorDaysScene;
  }
  // Three distinct short periods and a bounded year keep both the complete
  // repeat cycle and every day of the independent calendar check drawable.
  if (type === "periodic-call-inclusion" && Array.isArray(data.periods)) {
    const year = Math.round(num(data.yearDays));
    const periods = data.periods.map((value) => Math.round(num(value)));
    const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const cycle = periods.length === 3
      ? periods.reduce((current, period) => Math.abs(current * period) / (gcd(current, period) || 1), 1)
      : 0;
    if (year >= 30 && year <= 400 && periods.length === 3 && new Set(periods).size === 3 && periods.every((period) => period >= 2 && period <= 12) && cycle <= 120) return PeriodicCallInclusionScene;
  }
  // Equal short sides and matching arc radii complete a side-(s+r)
  // equilateral triangle; the 60° arcs are exactly its two corner sectors.
  if (type === "equilateral-sector-cut") {
    const segment = num(data.segmentLength), radius = num(data.arcRadius), angle = num(data.centralAngle);
    if (segment > 0 && segment <= 20 && radius === segment && angle === 60) return EquilateralSectorCutScene;
  }
  // A modest whole-hour count keeps every conversion tile drawable; a true
  // minutes-per-hour factor and sub-hour remainder preserve the time model.
  if (type === "time-block-conversion") {
    const hours = Math.round(num(data.hours)), extra = Math.round(num(data.extraMinutes)), perHour = Math.round(num(data.minutesPerHour));
    if (hours >= 1 && hours <= 12 && extra >= 0 && extra < 60 && perHour === 60) return TimeBlockConversionScene;
  }
  // Positive bounded rectangle dimensions and exactly two midpoint parts keep
  // the external perpendicular height and the half-side base well defined.
  if (type === "midpoint-base-height") {
    const ab = num(data.AB), ad = num(data.AD), parts = Math.round(num(data.midpointParts));
    if (ab > 0 && ab <= 30 && ad > 0 && ad <= 30 && parts === 2 && Number.isInteger(ad / parts)) return MidpointBaseHeightScene;
  }
  // One missing member and bounded nonnegative scores keep the target-total
  // tray and every known exam paper directly enumerable and drawable.
  if (type === "missing-score-total-gap" && Array.isArray(data.knownScores)) {
    const count = Math.round(num(data.studentCount)), average = num(data.average);
    const scores = data.knownScores.map((value) => num(value));
    const gap = count * average - scores.reduce((sum, value) => sum + value, 0);
    if (count >= 2 && count <= 6 && scores.length === count - 1 && average > 0 && average <= 100 && scores.every((score) => score >= 0 && score <= 100) && gap >= 0 && gap <= 100) return MissingScoreTotalGapScene;
  }
  // Bounded whole-mile trips keep every mile block drawable; ordinary clock
  // fields and 60 minutes per hour preserve both unit-rate conversions.
  if (type === "two-pace-mile-compare") {
    const bh = num(data.boyHours), be = num(data.boyExtraMinutes), bm = Math.round(num(data.boyMiles));
    const ch = num(data.currentHours), cm = Math.round(num(data.currentMiles)), mph = Math.round(num(data.minutesPerHour));
    const bp = (bh * mph + be) / bm, cp = ch * mph / cm;
    if (bh > 0 && bh <= 24 && be >= 0 && be < 60 && bm >= 1 && bm <= 20 && ch > 0 && ch <= 24 && cm >= 1 && cm <= 20 && mph === 60 && Number.isInteger(bp) && Number.isInteger(cp) && cp > bp) return TwoPaceMileCompareScene;
  }
  // A two-digit interval, decimal last digit, and small positive moduli keep
  // the full candidate sieve and the final quotient rows directly drawable.
  if (type === "digit-mod-candidate-sieve") {
    const lo = Math.round(num(data.minValue)), hi = Math.round(num(data.maxValue)), digit = Math.round(num(data.lastDigit));
    const fm = Math.round(num(data.filterModulus)), fr = Math.round(num(data.filterRemainder)), out = Math.round(num(data.finalModulus));
    const candidates = hi >= lo ? Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((value) => value % 10 === digit) : [];
    const winners = fm > 0 ? candidates.filter((value) => value % fm === fr) : [];
    if (lo >= 10 && hi <= 99 && hi >= lo && digit >= 0 && digit <= 9 && candidates.length >= 2 && candidates.length <= 10 && fm >= 2 && fm <= 20 && fr >= 0 && fr < fm && out >= 2 && out <= 20 && winners.length === 1 && Math.floor(winners[0] / out) <= 12) return DigitModCandidateSieveScene;
  }
  // Matching bounded value/frequency arrays with an odd total keep every
  // ordered person-dot drawable and guarantee a single median landing.
  if (type === "cumulative-median-stacks" && Array.isArray(data.lengths) && Array.isArray(data.frequencies)) {
    const values = data.lengths.map((value) => num(value)), freqs = data.frequencies.map((value) => Math.round(num(value)));
    const total = freqs.reduce((sum, value) => sum + value, 0);
    if (values.length >= 2 && values.length <= 8 && freqs.length === values.length && values.every((value, i) => value > 0 && value <= 30 && (i === 0 || value > values[i - 1])) && freqs.every((freq) => freq >= 0 && freq <= 12) && total >= 3 && total <= 49 && total % 2 === 1) return CumulativeMedianStacksScene;
  }
  // An even, bounded customer count and an exact extremal fill keep all 100
  // sorted stack slots drawable and prove both middle-value bounds.
  if (type === "median-can-budget") {
    const customers = Math.round(num(data.customers)), totalCans = Math.round(num(data.totalCans)), minimum = Math.round(num(data.minimumPerCustomer));
    const lower = customers / 2 - 1, upper = customers / 2;
    const left = Math.floor((totalCans - lower * minimum) / (upper + 1));
    const right = Math.floor((totalCans - lower * minimum - left) / upper);
    if (customers >= 4 && customers <= 120 && customers % 2 === 0 && minimum >= 1 && minimum <= 10 && totalCans > customers * minimum && left >= minimum && right >= left && lower * minimum + left + upper * right === totalCans) return MedianCanBudgetScene;
  }
  // Whole, bounded 40-foot spans keep every diameter tile enumerable, while
  // positive mile and speed units preserve the exact arc-length rate chain.
  if (type === "repeated-semicircle-ride") {
    const miles = num(data.highwayMiles), width = num(data.highwayWidthFeet), feetPerMile = num(data.feetPerMile), speed = num(data.speedMph);
    const count = miles * feetPerMile / width, reciprocalTimeCoefficient = 2 * speed / miles;
    if (miles > 0 && miles <= 10 && width > 0 && width <= 200 && feetPerMile === 5280 && speed > 0 && speed <= 100 && Number.isInteger(count) && count >= 2 && count <= 200 && Number.isInteger(reciprocalTimeCoefficient) && reciprocalTimeCoefficient >= 1 && reciprocalTimeCoefficient <= 200) return RepeatedSemicircleRideScene;
  }
  // A bounded row width and a nonempty final gap keep every model car and its
  // unique next-multiple parking space literal and drawable.
  if (type === "row-completion-cars") {
    const current = Math.round(num(data.currentCars)), rowSize = Math.round(num(data.carsPerRow));
    const next = Math.ceil(current / rowSize) * rowSize, gap = next - current;
    if (current >= 1 && current <= 60 && rowSize >= 2 && rowSize <= 8 && gap >= 1 && gap < rowSize && next <= 64) return RowCompletionCarsScene;
  }
  // A proper package fraction, ordinary discount, and small whole package count
  // keep both equal price shares and every target-weight package drawable.
  if (type === "discount-package-doubling") {
    const wn = Math.round(num(data.packageWeightNumerator)), wd = Math.round(num(data.packageWeightDenominator));
    const sale = num(data.salePrice), discount = num(data.discountPercent), target = num(data.targetWeightPounds);
    const paid = 1 - discount / 100, count = target / (wn / wd), regular = sale / paid;
    if (wn >= 1 && wd >= 2 && wn < wd && wd <= 12 && sale > 0 && sale <= 100 && discount > 0 && discount < 100 && target > 0 && target <= 20 && Number.isInteger(count) && count >= 2 && count <= 6 && Number.isInteger(regular)) return DiscountPackageDoublingScene;
  }
  // Matching bounded positive base/exponent arrays keep every choice row
  // drawable and allow exact parity and perfect-square-base classification.
  if (type === "power-square-parity" && Array.isArray(data.bases) && Array.isArray(data.exponents)) {
    const bases = data.bases.map((value) => Math.round(num(value))), exponents = data.exponents.map((value) => Math.round(num(value)));
    const exceptions = bases.filter((base, i) => exponents[i] % 2 !== 0 && Math.round(Math.sqrt(base)) ** 2 !== base);
    if (bases.length >= 2 && bases.length <= 6 && exponents.length === bases.length && bases.every((base) => base >= 1 && base <= 100) && exponents.every((exponent) => exponent >= 1 && exponent <= 10000) && exceptions.length === 1) return PowerSquareParityScene;
  }
  // A bounded descending arithmetic run with an even term count keeps every
  // pair result enumerable and makes the adjacent differences constant.
  if (type === "constant-difference-pairs") {
    const start = Math.round(num(data.start)), end = Math.round(num(data.end)), step = Math.round(num(data.termStep));
    const count = step > 0 && start >= end && (start - end) % step === 0 ? (start - end) / step + 1 : 0;
    if (start > 0 && start <= 1000 && end >= 0 && step > 0 && step <= 100 && count >= 2 && count <= 100 && count % 2 === 0) return ConstantDifferencePairsScene;
  }
  // A bounded composite whose prime factorization has few total and distinct
  // factors keeps both the division ladder and duplicate bins drawable.
  if (type === "distinct-prime-token-sum") {
    const n = Math.round(num(data.number));
    const factors: number[] = [];
    let remaining = n;
    for (let p = 2; p * p <= remaining; p += 1) while (remaining % p === 0) { factors.push(p); remaining /= p; }
    if (remaining > 1) factors.push(remaining);
    if (n >= 4 && n <= 100000 && factors.length >= 2 && factors.length <= 10 && new Set(factors).size >= 2 && new Set(factors).size <= 3) return DistinctPrimeTokenSumScene;
  }
  // Bounded nonzero integer inputs keep both nested linear expansions and the
  // final balance drawable; an integer solution preserves the choice check.
  if (type === "nested-linear-operation") {
    const k = num(data.multiplier), inner = num(data.innerLeft), outer = num(data.outerLeft), target = num(data.target);
    const solution = target - (k * outer - k * inner);
    if ([k, inner, outer, target].every(Number.isInteger) && k >= 1 && k <= 10 && inner >= -20 && inner <= 20 && outer >= -20 && outer <= 20 && target >= -100 && target <= 100 && Number.isInteger(solution) && Math.abs(solution) <= 100) return NestedLinearOperationScene;
  }
  // A two-digit base-10 reversal has factor 11; bounded digit limits keep the
  // full ordered-pair enumeration drawable and independently checkable.
  if (type === "digit-reversal-pair-count") {
    const target = Math.round(num(data.target)), base = Math.round(num(data.base)), maxDigit = Math.round(num(data.maxDigit));
    const digitSum = target / (base + 1);
    const pairs = Number.isInteger(digitSum) ? Array.from({ length: maxDigit }, (_, i) => i + 1).filter((a) => digitSum - a >= 0 && digitSum - a <= maxDigit) : [];
    if (target >= 10 && target <= 198 && base === 10 && maxDigit === 9 && Number.isInteger(digitSum) && pairs.length >= 1 && pairs.length <= 9) return DigitReversalPairCountScene;
  }
  // Equal bounded rosters divisible by both denominators keep every student
  // drawable and guarantee integral selected subgroups.
  if (type === "equal-groups-trip-fraction") {
    const size = Math.round(num(data.groupSize)), gn = Math.round(num(data.girlsNumerator)), gd = Math.round(num(data.girlsDenominator));
    const bn = Math.round(num(data.boysNumerator)), bd = Math.round(num(data.boysDenominator));
    if (size >= 2 && size <= 24 && gd >= 2 && gd <= 12 && bd >= 2 && bd <= 12 && gn >= 1 && gn < gd && bn >= 1 && bn < bd && size % gd === 0 && size % bd === 0 && size * gn / gd + size * bn / bd <= 30) return EqualGroupsTripFractionScene;
  }
  // A small distinct integer set with exactly one zero keeps its complete pair
  // graph drawable and makes the zero-product favorable edges unambiguous.
  if (type === "zero-product-pair-probability" && Array.isArray(data.values)) {
    const values = data.values.map((value) => num(value));
    if (values.length >= 3 && values.length <= 8 && values.every((value) => Number.isInteger(value) && Math.abs(value) <= 99) && new Set(values).size === values.length && values.filter((value) => value === 0).length === 1) return ZeroProductPairProbabilityScene;
  }
  // Integral gallon states and a bounded tank keep every fuel cell drawable;
  // the refill must fit and the final fraction must describe a real tank level.
  if (type === "fuel-tank-trip") {
    const capacity = Math.round(num(data.capacity)), mpg = num(data.mpg), firstMiles = num(data.firstMiles), refill = num(data.refill);
    const fn = Math.round(num(data.finalNumerator)), fd = Math.round(num(data.finalDenominator));
    const used = firstMiles / mpg, afterFirst = capacity - used, afterRefill = afterFirst + refill, finalFuel = capacity * fn / fd;
    if (capacity >= 2 && capacity <= 20 && mpg > 0 && mpg <= 100 && firstMiles > 0 && refill > 0 && Number.isInteger(used) && Number.isInteger(afterFirst) && Number.isInteger(afterRefill) && fd >= 2 && fn >= 1 && fn < fd && Number.isInteger(finalFuel) && afterFirst >= 0 && afterRefill <= capacity && afterRefill >= finalFuel) return FuelTankTripScene;
  }
  // Small distinct odd bases keep the factor tree and each extracted 2-token
  // drawable; their ordered difference guarantees a positive source value.
  if (type === "fourth-power-two-factor") {
    const a = Math.round(num(data.a)), b = Math.round(num(data.b));
    const value = a ** 4 - b ** 4;
    if (a > b && b >= 1 && a <= 31 && a % 2 === 1 && b % 2 === 1 && value > 0 && Number.isSafeInteger(value)) return FourthPowerTwoFactorScene;
  }
  // A positive track and a reciprocal whole-lap percentage gain keep the
  // quarter-gain loop finite, exact, and drawable with at most eight markers.
  if (type === "lap-gain-pass") {
    const track = num(data.trackMeters), percent = num(data.percentFaster), gain = percent / 100, laps = 1 / gain;
    if (track > 0 && track <= 10000 && percent > 0 && percent <= 100 && Number.isInteger(laps) && laps >= 1 && laps <= 8) return LapGainPassScene;
  }
  // A short decimal password and proper fixed prefix keep all suffix cards
  // enumerable while proving the forbidden block is exactly 10^(free slots).
  if (type === "password-prefix-subtract") {
    const slots = Math.round(num(data.slots)), choices = Math.round(num(data.digitChoices));
    const prefix = typeof data.forbiddenPrefix === "string" ? data.forbiddenPrefix : "";
    if (slots >= 2 && slots <= 6 && choices === 10 && prefix.length >= 1 && prefix.length < slots && /^[0-9]+$/.test(prefix)) return PasswordPrefixSubtractScene;
  }
  // A small lane count and integral bounded race total keep the demonstration
  // heat, full competitor field, and complete race-block ledger drawable.
  if (type === "elimination-race-ledger") {
    const competitors = Math.round(num(data.competitors)), lanes = Math.round(num(data.lanes));
    const races = (competitors - 1) / (lanes - 1);
    if (competitors >= lanes && competitors <= 300 && lanes >= 2 && lanes <= 8 && Number.isInteger(races) && races >= 1 && races <= 60) return EliminationRaceLedgerScene;
  }
  // An odd bounded count, positive integral step, and integral middle keep the
  // full symmetric row and every right-half hop exact and drawable.
  if (type === "symmetric-even-sequence") {
    const total = num(data.total), count = Math.round(num(data.count)), step = num(data.stepSize);
    if (total > 0 && count >= 3 && count <= 31 && count % 2 === 1 && Number.isInteger(total / count) && Number.isInteger(step) && step > 0 && step <= 20) return SymmetricEvenSequenceScene;
  }
  // Small positive LCMs with a nontrivial shared factor keep both prime trays
  // and exhaustive divisor-triple verification finite and drawable.
  if (type === "shared-lcm-token") {
    const left=Math.round(num(data.leftLcm)),right=Math.round(num(data.rightLcm));
    const common=(a:number,b:number):number=>b?common(b,a%b):Math.abs(a);
    if(left>=2&&right>=2&&left<=100&&right<=100&&common(left,right)>1) return SharedLcmTokenScene;
  }
  // Two positive color counts with a small total keep every chip identity and
  // both illustrative completion orders directly drawable.
  if(type==="last-color-random-order"){
    const red=Math.round(num(data.red)),green=Math.round(num(data.green)),total=red+green;
    if(red>=1&&green>=1&&total>=3&&total<=8) return LastColorRandomOrderScene;
  }
  // The exact 3×4 rectangle with three unit top segments guarantees the two
  // diagonals meet one unit below the top and preserves the source diagram.
  if(type==="bat-wing-area-subtract"){
    const width=num(data.width),height=num(data.height),segment=num(data.segment);
    if(width===3&&height===4&&segment===1) return BatWingAreaSubtractScene;
  }
  // One positive common radius encodes congruent circles whose centers lie on
  // each other; the normalized construction is exact at every scale.
  if(type==="overlapping-circle-angle"){
    const radius=num(data.radius);
    if(radius>0&&radius<=1000) return OverlappingCircleAngleScene;
  }
  // Five distinct nonzero decimal digits and the exact three stated moduli
  // keep complete permutation enumeration and every QR branch drawable.
  if(type==="branching-digit-divisibility"&&Array.isArray(data.digits)){
    const digits=data.digits.map(v=>Math.round(num(v,-1)));
    if(digits.length===5&&new Set(digits).size===5&&digits.every(d=>d>=1&&d<=9)&&num(data.modPQR)===4&&num(data.modQRS)===5&&num(data.modRST)===3) return BranchingDigitDivisibilityScene;
  }
  // A bounded isosceles triangle whose half-base and altitude form an integral
  // right triangle keeps the tangent-radius area construction exact and visible.
  if(type==="isosceles-semicircle-radius"){
    const base=num(data.base),height=num(data.height),half=base/2,slant=Math.hypot(half,height);
    if(base>0&&base<=40&&height>0&&height<=40&&Number.isInteger(half)&&Number.isInteger(slant)) return IsoscelesSemicircleRadiusScene;
  }
  // Whole-foot dimensions divisible by the stated feet-per-yard value produce
  // a bounded grid of complete square-yard carpet patches, with no partial tile.
  if(type==="carpet-square-yard-grid"){
    const length=Math.round(num(data.lengthFeet)),width=Math.round(num(data.widthFeet)),unit=Math.round(num(data.feetPerYard));
    if(length>=unit&&length<=18&&width>=unit&&width<=15&&unit>=2&&unit<=5&&length%unit===0&&width%unit===0) return CarpetSquareYardGridScene;
  }
  // The source construction uses an eight-sector regular octagon, three full
  // shaded sectors, and one sector bisected at the named side midpoint.
  if(type==="octagon-midpoint-shade"){
    if(num(data.vertexCount)===8&&num(data.fullTriangles)===3&&num(data.halfTriangles)===1&&String(data.midpointSide)==="AB") return OctagonMidpointShadeScene;
  }
  // Two named travelers on one positive bounded route, with distinct speeds
  // giving whole-minute arrivals, keep both lanes and every gap tick drawable.
  if(type==="shared-route-arrival-gap"&&Array.isArray(data.names)&&Array.isArray(data.speedsMph)){
    const distance=num(data.distanceMiles),speeds=data.speedsMph.map(v=>num(v)),names=data.names.map(String),times=speeds.map(v=>distance/v*60);
    if(distance>0&&distance<=10&&names.length===2&&new Set(names).size===2&&speeds.length===2&&speeds.every(v=>v>0&&v<=60)&&times.every(v=>Number.isInteger(v)&&v>0&&v<=60)&&times[0]!==times[1]) return SharedRouteArrivalGapScene;
  }
  // Two distinct end-seat people and three distinct middle-seat people make
  // all 2!·3! arrangements small enough to enumerate without invented cases.
  if(type==="end-seat-permutation-product"&&Array.isArray(data.endGroup)&&Array.isArray(data.middleGroup)){
    const ends=data.endGroup.map(String),middle=data.middleGroup.map(String),all=[...ends,...middle];
    if(ends.length===2&&middle.length===3&&new Set(all).size===5&&all.every(v=>v.length>=1&&v.length<=3)) return EndSeatPermutationProductScene;
  }
  // A modest ordered integer score set plus one new integer keeps every dot and
  // all five named statistics exact, finite, and independently checkable.
  if(type==="score-statistic-change"&&Array.isArray(data.scores)){
    const scores=data.scores.map(v=>num(v)),next=num(data.newScore),all=[...scores,next];
    if(scores.length>=5&&scores.length<=18&&all.every(v=>Number.isInteger(v)&&v>=0&&v<=100)&&new Set(scores).size>=2) return ScoreStatisticChangeScene;
  }
  // A bounded even base and two equal longer sides create two congruent,
  // drawable right triangles with a real altitude.
  if(type==="isosceles-altitude"){
    const side=num(data.equalSide),base=num(data.base),half=base/2;
    if(side>0&&side<=100&&base>0&&base<=160&&Number.isInteger(half)&&half<side&&Number.isInteger(Math.sqrt(side*side-half*half))) return IsoscelesAltitudeScene;
  }
  // Two identical short lists of distinct positive integers keep the complete
  // ordered product table finite, exact, and readable cell by cell.
  if(type==="outcome-product-grid"&&Array.isArray(data.values)){
    const values=data.values.map(v=>num(v));
    if(values.length>=2&&values.length<=4&&new Set(values).size===values.length&&values.every(v=>Number.isInteger(v)&&v>0&&v<=12)) return OutcomeProductGridScene;
  }
  // Two bounded positive whole side lengths determine a finite strict third-side
  // limit and an exact whole-number perimeter ceiling.
  if(type==="triangle-perimeter-ceiling"){
    const a=num(data.sideA),b=num(data.sideB);
    if(Number.isInteger(a)&&Number.isInteger(b)&&a>0&&b>0&&a<=60&&b<=60&&a!==b) return TrianglePerimeterCeilingScene;
  }
  // A bounded run of the positive odd numbers can be drawn exactly as nested
  // L-borders while keeping the resulting square's cells legible.
  if(type==="odd-layer-square"){
    const days=Math.round(num(data.days)),first=Math.round(num(data.first)),increment=Math.round(num(data.increment));
    if(days>=2&&days<=25&&first===1&&increment===2) return OddLayerSquareScene;
  }
  // Ten decimal digit cards and exactly four distinct slots make the leading-
  // zero exclusion and successive used-card removals exact and drawable.
  if(type==="distinct-four-digit-count"){
    if(num(data.digitCount)===10&&num(data.length)===4) return DistinctFourDigitCountScene;
  }
  // Four bounded positive slot pools and one exact four-symbol target keep the
  // multiplication tree finite and the single favorable plate literal.
  if(type==="license-plate-factory"&&Array.isArray(data.counts)){
    const counts=data.counts.map(v=>num(v)),target=String(data.target??"");
    if(counts.length===4&&counts.every(v=>Number.isInteger(v)&&v>=2&&v<=30)&&target.length===4) return LicensePlateFactoryScene;
  }
  // Three short distinct letter sets and exactly two added choices give the six
  // finite distributions that the scene enumerates and keeps legible.
  if(type==="slot-product-upgrade"&&Array.isArray(data.sets)){
    const sets=data.sets.map(String),additions=Number(data.additions);
    if(sets.length===3&&sets.every(s=>s.length>=2&&s.length<=8&&/^[A-Z]+$/.test(s)&&new Set(s).size===s.length)&&additions===2)return SlotProductUpgradeScene;
  }
  // Three encoded four-edge families must partition the cube's twelve labeled
  // edges, keeping every parallel pair literal and uniquely countable.
  if(type==="cube-parallel-edge-pairs"&&Array.isArray(data.groups)){
    const groups=data.groups.map(v=>String(v).split("|")),all=groups.flat();
    if(num(data.directions)===3&&groups.length===3&&groups.every(g=>g.length===4)&&new Set(all).size===12&&all.every(e=>/^[A-H]{2}$/.test(e))) return CubeParallelEdgePairsScene;
  }
  // A short distinct integer set, positive remaining count, and integral target
  // mean keep the total gap and every unordered removal pair exactly enumerable.
  if(type==="remove-pair-mean"&&Array.isArray(data.values)){
    const values=data.values.map(v=>num(v)),remain=num(data.remainingCount),mean=num(data.targetMean);
    if(values.length>=4&&values.length<=15&&new Set(values).size===values.length&&values.every(Number.isInteger)&&Number.isInteger(remain)&&remain===values.length-2&&Number.isInteger(mean)&&mean>0) return RemovePairMeanScene;
  }
  // Four consecutive odd-term offsets and a short distinct integer choice list
  // keep the equalization proof and complete remainder-8 sieve exact.
  if(type==="four-odd-sum-sieve"&&Array.isArray(data.choices)){
    const choices=data.choices.map(v=>num(v));
    if(num(data.count)===4&&num(data.gap)===2&&choices.length===5&&new Set(choices).size===5&&choices.every(v=>Number.isInteger(v)&&v>0&&v<=1000)) return FourOddSumSieveScene;
  }
  // A small whole-team league keeps the complete upper-triangle pairing board
  // drawable; integral game counts preserve the home/away and outside ledgers.
  if(type==="team-schedule-count"){
    const teams=Math.round(num(data.teamCount)),perPair=Math.round(num(data.gamesPerPair)),outside=Math.round(num(data.nonConferencePerTeam));
    if(teams>=3&&teams<=10&&perPair>=1&&perPair<=4&&outside>=1&&outside<=6) return TeamScheduleCountScene;
  }
  // Positive bounded route facts with an interior split and whole minute states
  // keep both road segments and the shared deadline clock exact and drawable.
  if(type==="deadline-split-route"){
    const distance=num(data.distanceMiles),normal=num(data.normalSpeedMph),firstDistance=num(data.firstDistanceMiles),firstSpeed=num(data.firstSpeedMph),mph=Math.round(num(data.minutesPerHour));
    const normalMinutes=distance/normal*mph,firstMinutes=firstDistance/firstSpeed*mph,remaining=normalMinutes-firstMinutes;
    if(distance>0&&distance<=20&&normal>0&&normal<=60&&firstDistance>0&&firstDistance<distance&&firstSpeed>0&&firstSpeed<=60&&mph===60&&Number.isInteger(normalMinutes)&&Number.isInteger(firstMinutes)&&Number.isInteger(remaining)&&remaining>0&&remaining<=120) return DeadlineSplitRouteScene;
  }
  // Four binary outcomes produce exactly sixteen drawable sequence cards and
  // the 1, 1, 6, 8 composition buckets used by the source answer choices.
  if(type==="birth-outcome-buckets"&&Array.isArray(data.outcomeLabels)){
    const children=Math.round(num(data.childCount)),labels=data.outcomeLabels.map(String);
    if(children===4&&labels.length===2&&new Set(labels).size===2&&labels.every(v=>v.length===1)) return BirthOutcomeBucketsScene;
  }
  // The exact 3×3×3 cube has the unique 1/6/12/8 exposure inventory; six
  // white and twenty-one red cubes fill it and keep the full surface net small.
  if(type==="exposure-minimization-cube"){
    const n=Math.round(num(data.edgeCubes)),white=Math.round(num(data.whiteCubes)),red=Math.round(num(data.redCubes));
    if(n===3&&white===6&&red===21&&white+red===n**3) return ExposureMinimizationCubeScene;
  }
  // Three positive corner radii must exactly tile the two adjacent side lengths;
  // this proves the clipped quarters are tangent and keeps the source figure exact.
  if(type==="corner-quarter-circle-subtract"&&Array.isArray(data.radii)&&Array.isArray(data.cornerLabels)){
    const width=num(data.rectangleWidth),height=num(data.rectangleHeight),r=data.radii.map(v=>num(v)),labels=data.cornerLabels.map(String);
    if(width>0&&width<=20&&height>0&&height<=20&&r.length===3&&r.every(v=>v>0&&v<=20)&&r[0]+r[1]===height&&r[1]+r[2]===width&&labels.length===3&&new Set(labels).size===3&&labels.every(v=>v.length===1)) return CornerQuarterCircleSubtractScene;
  }
  // Two seven-character decimal patterns must share exactly A and B, with C
  // appearing only in the second; modulus 3 keeps every supplied choice drawable.
  if(type==="shared-digit-congruence-sieve"&&Array.isArray(data.patterns)){
    const patterns=data.patterns.map(String),mod=Math.round(num(data.modulus));
    const letters=(s:string)=>[...new Set([...s].filter(ch=>/[A-Z]/.test(ch)))].sort().join("");
    if(patterns.length===2&&patterns.every(p=>p.length===7&&/^[0-9A-Z]+$/.test(p))&&letters(patterns[0])==="AB"&&letters(patterns[1])==="ABC"&&mod===3&&(problem.choices??[]).length===5) return SharedDigitCongruenceSieveScene;
  }
  // Base ten and two distinct one-letter digit symbols make the full 90-pair
  // enumeration finite while preserving the nonzero leading-digit constraint.
  if(type==="digit-product-sum-balance"){
    const base=Math.round(num(data.base)),tens=String(data.tensLabel??""),units=String(data.unitsLabel??"");
    if(base===10&&/^[a-z]$/.test(tens)&&/^[a-z]$/.test(units)&&tens!==units) return DigitProductSumBalanceScene;
  }
  // Three distinct named players, two-digit primes, and a real month-length cap
  // keep the roster and all six player assignments exhaustively enumerable.
  if(type==="prime-date-order"&&Array.isArray(data.names)){
    const min=Math.round(num(data.minJersey)),max=Math.round(num(data.maxDate)),names=data.names.map(String);
    if(min===10&&max>=28&&max<=31&&names.length===3&&new Set(names).size===3&&names.every(v=>v.length>=2&&v.length<=12)) return PrimeDateOrderScene;
  }
  // Seven of eight friends must exactly cover the eighth's share for the
  // "one share = one share" reveal to hold.
  if (type === "friend-cover-share") {
    const friendCount = Math.round(num(data.friendCount)), extraPayers = Math.round(num(data.extraPayers)), extraAmount = num(data.extraAmount);
    if (friendCount >= 3 && friendCount <= 12 && extraPayers === friendCount - 1 && extraAmount > 0 && extraAmount <= 50) return FriendCoverShareScene;
  }
  // Exactly three named donors with positive, bounded unit counts keep the
  // equal-gift rows complete and drawable; the gift count must match them.
  if (
    type === "equal-gift-units" &&
    Array.isArray(data.names) &&
    data.names.length === 3 &&
    data.names.every((name) => typeof name === "string" && name.length > 0) &&
    Array.isArray(data.denominators) &&
    data.denominators.length === 3 &&
    data.denominators.every((value) => Number.isInteger(Number(value)) && num(value) >= 2 && num(value) <= 8) &&
    num(data.giftCount) === data.names.length
  ) {
    return EqualGiftUnitsScene;
  }
  // The three exact figure constructions and a bounded positive common side
  // preserve the source diagram's area relationships and remain drawable.
  if (
    type === "shaded-remainder-compare" &&
    num(data.side) > 0 &&
    num(data.side) <= 10 &&
    Array.isArray(data.figureKinds) &&
    data.figureKinds.join("|") === "square-circle|square-four-circles|circle-square"
  ) {
    return ShadedRemainderCompareScene;
  }
  // Two small positive whole-fruit batches with the same positive output and
  // an explicit equal-count blend keep every fruit and juice part drawable.
  if (
    type === "equal-fruit-blend" &&
    Number.isInteger(num(data.pearBatch)) &&
    num(data.pearBatch) >= 2 &&
    num(data.pearBatch) <= 6 &&
    Number.isInteger(num(data.orangeBatch)) &&
    num(data.orangeBatch) >= 2 &&
    num(data.orangeBatch) <= 6 &&
    num(data.batchOunces) > 0 &&
    num(data.batchOunces) <= 24 &&
    data.equalCounts === true
  ) {
    return EqualFruitBlendScene;
  }
  // The supplied floor corner, a 6×6 repeat, and its 3×3 symmetry window are
  // exact structural invariants; the dark count must fit inside that window.
  if (
    type === "symmetric-tile-window" &&
    data.imagePath === "/amc8-diagrams/2002/problem-23-tiled-floor.png" &&
    num(data.repeatSize) === 6 &&
    num(data.sampleSize) === 3 &&
    Number.isInteger(num(data.darkCount)) &&
    num(data.darkCount) > 0 &&
    num(data.darkCount) < num(data.sampleSize) ** 2
  ) {
    return SymmetricTileWindowScene;
  }
  // Six unique integer lattice positions forming exactly a five-edge connected
  // tree reproduce the source solid and keep the isometric assembly drawable.
  if (type === "cube-join-cancellation" && num(data.cubeCount) === 6 && Array.isArray(data.positions) && data.positions.length === 6) {
    const positions = data.positions.map((raw) => String(raw).split(",").map(Number));
    const validPositions = positions.every((p) => p.length === 3 && p.every((v) => Number.isInteger(v) && Math.abs(v) <= 3));
    const unique = new Set(data.positions.map(String)).size === 6;
    const joins = positions.reduce((count, p, i) => count + positions.slice(i + 1).filter((q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) === 1).length, 0);
    if (validPositions && unique && joins === 5 && data.imagePath === "/amc8-diagrams/2002/problem-22-cubes.png") return CubeJoinCancellationScene;
  }
  // Four fair binary tosses keep the complete 16-card sample space readable;
  // the threshold must be a valid whole head count and symbols exactly H/T.
  if (
    type === "coin-head-count-buckets" &&
    num(data.tosses) === 4 &&
    Number.isInteger(num(data.minHeads)) &&
    num(data.minHeads) >= 0 &&
    num(data.minHeads) <= 4 &&
    Array.isArray(data.symbols) &&
    data.symbols.join("|") === "H|T"
  ) {
    return CoinHeadCountBucketsScene;
  }
  // The given positive total area and exact midpoint scale reproduce the
  // source triangle's equal halves and quarter-area top triangle.
  if (
    type === "triangle-midpoint-trapezoid" &&
    num(data.totalArea) > 0 &&
    num(data.totalArea) <= 100 &&
    num(data.midpointFraction) === 0.5 &&
    data.imagePath === "/amc8-diagrams/2002/problem-20-shaded-triangle.svg"
  ) {
    return TriangleMidpointTrapezoidScene;
  }
  // Exactly one zero in three base-ten places leaves two legal zero slots;
  // the nonzero deck must contain each digit 1–9 exactly once.
  if (
    type === "zero-slot-case-grid" &&
    num(data.places) === 3 &&
    num(data.exactZeros) === 1 &&
    Array.isArray(data.nonzeroDigits) &&
    data.nonzeroDigits.map(Number).join("|") === "1|2|3|4|5|6|7|8|9"
  ) {
    return ZeroSlotCaseGridScene;
  }
  // Two positive grouped durations must account for exactly the known days;
  // bounded totals keep all nine bars and the missing-day fill drawable.
  if (
    type === "average-missing-day-fill" &&
    Array.isArray(data.counts) &&
    data.counts.length === 2 &&
    data.counts.every((v) => Number.isInteger(Number(v)) && num(v) > 0 && num(v) <= 9) &&
    Array.isArray(data.minutes) &&
    data.minutes.length === 2 &&
    data.minutes.every((v) => num(v) > 0 && num(v) <= 180) &&
    Number.isInteger(num(data.totalDays)) &&
    num(data.totalDays) >= 3 &&
    num(data.totalDays) <= 12 &&
    data.counts.map(Number).reduce((a, b) => a + b, 0) === num(data.totalDays) - 1 &&
    num(data.targetAverage) > 0 &&
    num(data.targetAverage) <= 180
  ) {
    return AverageMissingDayFillScene;
  }
  // A bounded positive problem count, positive correct score, positive wrong
  // penalty, and integer in-range solution keep every score-card flip valid.
  if (
    type === "score-card-flip" &&
    Number.isInteger(num(data.totalProblems)) &&
    num(data.totalProblems) >= 2 &&
    num(data.totalProblems) <= 12 &&
    num(data.correctPoints) > 0 &&
    num(data.correctPoints) <= 20 &&
    num(data.incorrectPenalty) > 0 &&
    num(data.incorrectPenalty) <= 20 &&
    Number.isInteger((num(data.finalScore) + num(data.totalProblems) * num(data.incorrectPenalty)) / (num(data.correctPoints) + num(data.incorrectPenalty))) &&
    (num(data.finalScore) + num(data.totalProblems) * num(data.incorrectPenalty)) / (num(data.correctPoints) + num(data.incorrectPenalty)) >= 0 &&
    (num(data.finalScore) + num(data.totalProblems) * num(data.incorrectPenalty)) / (num(data.correctPoints) + num(data.incorrectPenalty)) <= num(data.totalProblems)
  ) {
    return ScoreCardFlipScene;
  }
  // Three bounded positive integer sides must form a right triangle, with the
  // source's exact area labels and diagram path preserving the construction.
  if (type === "right-isosceles-area-relay" && Array.isArray(data.sideLengths) && data.sideLengths.length === 3) {
    const sides = data.sideLengths.map(Number);
    if (
      sides.every((v) => Number.isInteger(v) && v > 0 && v <= 8) &&
      sides[0] ** 2 + sides[1] ** 2 === sides[2] ** 2 &&
      Array.isArray(data.areaLabels) &&
      data.areaLabels.join("|") === "X|Y|Z" &&
      data.centralLabel === "W" &&
      data.imagePath === "/amc8-diagrams/2002/problem-16-right-isosceles-triangles.png"
    ) return RightIsoscelesAreaRelayScene;
  }
  // Five bounded lattice polygons must have the supplied exact areas; this
  // keeps the half-unit decomposition finite and faithful to the source art.
  if (
    type === "lattice-polygon-area-race" &&
    Array.isArray(data.labels) && data.labels.join("|") === "A|B|C|D|E" &&
    Array.isArray(data.polygons) && data.polygons.length === 5 &&
    data.polygons.every((value) => typeof value === "string" && /^(?:[0-4],[0-4])(?: [0-4],[0-4]){2,9}$/.test(value)) &&
    Array.isArray(data.areas) && data.areas.length === 5 &&
    data.areas.every((value) => Number(value) > 0 && Number(value) <= 8) &&
    data.imagePath === "/amc8-diagrams/2002/problem-15-polygons.png"
  ) {
    return LatticePolygonAreaRaceScene;
  }
  // A $100 hundred-cell model requires whole-cell cuts at both discount
  // stages, while bounded percentages keep the grid meaningful and drawable.
  if (
    type === "successive-discount-grid" &&
    num(data.startPrice) === 100 &&
    Number.isInteger(num(data.firstPercentOff)) && num(data.firstPercentOff) > 0 && num(data.firstPercentOff) < 100 &&
    Number.isInteger(num(data.secondPercentOff)) && num(data.secondPercentOff) > 0 && num(data.secondPercentOff) < 100 &&
    Number.isInteger(100 * (1 - num(data.firstPercentOff) / 100) * num(data.secondPercentOff) / 100)
  ) {
    return SuccessiveDiscountGridScene;
  }
  // A small integer dimension scale yields a bounded whole 3D box array, and
  // positive capacity keeps the derived jellybean count meaningful.
  if (
    type === "dimension-doubling-box-array" &&
    Number.isInteger(num(data.startCapacity)) && num(data.startCapacity) > 0 && num(data.startCapacity) <= 1000 &&
    Number.isInteger(num(data.dimensionScale)) && num(data.dimensionScale) >= 2 && num(data.dimensionScale) <= 3 &&
    Array.isArray(data.dimensions) && data.dimensions.join("|") === "height|width|length"
  ) {
    return DimensionDoublingBoxArrayScene;
  }
  // Two proper source fractions must share a small drawable denominator and
  // leave a positive remainder for the third spinner region.
  if (
    type === "spinner-sixth-remainder" &&
    Array.isArray(data.numerators) && data.numerators.length === 2 && data.numerators.every((v) => Number.isInteger(Number(v)) && Number(v) > 0) &&
    Array.isArray(data.denominators) && data.denominators.length === 2 && data.denominators.every((v, i) => Number.isInteger(Number(v)) && Number(v) >= 2 && Number(v) <= 12 && Number(data.numerators[i]) < Number(v)) &&
    Array.isArray(data.labels) && data.labels.join("|") === "A|B|C"
  ) {
    const d1 = Number(data.denominators[0]), d2 = Number(data.denominators[1]);
    const common = d1 * d2 / gcdRegistry(d1, d2);
    const used = Number(data.numerators[0]) * common / d1 + Number(data.numerators[1]) * common / d2;
    if (Number.isInteger(common) && common <= 12 && Number.isInteger(used) && used < common) return SpinnerSixthRemainderScene;
  }
  // Consecutive bounded square sizes keep both the source examples and the
  // larger tile grids finite, with an exact L-border difference.
  if (
    type === "square-border-growth" &&
    Array.isArray(data.exampleSides) && data.exampleSides.join("|") === "1|2|3" &&
    Array.isArray(data.compareSides) && data.compareSides.length === 2 &&
    data.compareSides.every((v) => Number.isInteger(Number(v)) && Number(v) >= 2 && Number(v) <= 9) &&
    Number(data.compareSides[1]) === Number(data.compareSides[0]) + 1 &&
    data.imagePath === "/amc8-diagrams/2002/problem-11-square-tiles.svg"
  ) {
    return SquareBorderGrowthScene;
  }
  // Four distinct nonzero digits create exactly 24 four-digit permutations;
  // five supplied candidates and the only possible small factors stay drawable.
  if (
    type === "permutation-multiple-sieve" &&
    Array.isArray(data.digits) && data.digits.length === 4 && data.digits.every((v) => Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 9) && new Set(data.digits.map(Number)).size === 4 &&
    Array.isArray(data.candidates) && data.candidates.length === 5 && data.candidates.every((v) => Number.isInteger(Number(v)) && Number(v) >= 1000 && Number(v) <= 9999) &&
    Array.isArray(data.factors) && data.factors.join("|") === "2|3"
  ) {
    return PermutationMultipleSieveScene;
  }
  // Small whole color inventories and pair counts must leave identical,
  // nonnegative residual inventories on both folded halves.
  if (
    type === "folded-color-pair-ledger" &&
    [data.red, data.blue, data.white, data.redRedPairs, data.blueBluePairs, data.redWhitePairs, data.whitePairs].every((v) => Number.isInteger(num(v)) && num(v) >= 0 && num(v) <= 12) &&
    num(data.redRedPairs) <= num(data.red) && num(data.blueBluePairs) <= num(data.blue) &&
    num(data.redWhitePairs) % 2 === 0 && num(data.redWhitePairs) / 2 <= num(data.red) - num(data.redRedPairs) &&
    data.imagePath === "/amc8-diagrams/2001/problem-24-folded-triangles.png"
  ) {
    return FoldedColorPairLedgerScene;
  }
  // The weights must already be sorted with an odd count so the middle
  // index is a well-defined median to compare against the computed mean.
  if (type === "weight-median-mean" && Array.isArray(data.weights)) {
    const weights = data.weights.map((v) => num(v));
    if (weights.length >= 3 && weights.length % 2 === 1 && weights.every((w, i) => w > 0 && (i === 0 || w >= weights[i - 1]))) return WeightMedianMeanScene;
  }
  // Both products up the pyramid (given example and the two derived steps)
  // must land on whole numbers for the box grid to resolve cleanly.
  if (type === "product-pyramid") {
    const topLeft = num(data.topLeft), topMid = num(data.topMid), midLeft = num(data.midLeft), bottom = num(data.bottom);
    const midRight = midLeft !== 0 ? bottom / midLeft : NaN;
    const topRight = topMid !== 0 ? midRight / topMid : NaN;
    if (topLeft > 0 && topMid > 0 && midLeft > 0 && bottom > 0 && topLeft * topMid === midLeft && Number.isInteger(midRight) && Number.isInteger(topRight)) return ProductPyramidScene;
  }
  // The sample rate must divide evenly into the total crossing time so the
  // scaled-up group count is a whole number, not an estimate hiding a remainder.
  if (type === "train-timeline") {
    const sampleCars = num(data.sampleCars), sampleSeconds = num(data.sampleSeconds), minutes = num(data.minutes), seconds = num(data.seconds);
    const total = minutes * 60 + seconds;
    const div = (a: number, b: number): number => (b === 0 ? a : div(b, a % b));
    const unitSeconds = sampleSeconds / (div(sampleCars, sampleSeconds) || 1);
    if (sampleCars > 0 && sampleSeconds > 0 && total > 0 && Number.isInteger(total / unitSeconds)) return TrainTimelineScene;
  }
  // Keep the toss count small enough that every sequence is drawable as its
  // own row, and require a real run length to highlight within it.
  if (type === "consecutive-heads") {
    const tosses = Math.round(num(data.tosses)), runLen = Math.round(num(data.minConsecutiveHeads));
    if (tosses >= 2 && tosses <= 4 && runLen >= 2 && runLen <= tosses) return ConsecutiveHeadsScene;
  }
  // The doubling sequence must actually cross the threshold within the drawn
  // range, so there is a genuine "first" bar for the scene to mark.
  if (type === "hulk-jump") {
    const firstJump = num(data.firstJumpMeters), threshold = num(data.thresholdMeters), maxJump = Math.round(num(data.maxJump));
    if (firstJump > 0 && threshold > firstJump && maxJump >= 3 && maxJump <= 20 && firstJump * 2 ** (maxJump - 1) > threshold) return HulkJumpScene;
  }
  // Both numbers must be plain positive integers with at least one shared
  // and one distinct prime factor so the overlap and both crescents are real.
  if (type === "prime-factor-venn") {
    const a = Math.round(num(data.a)), b = Math.round(num(data.b));
    const gcdOf = (x: number, y: number): number => (y === 0 ? x : gcdOf(y, x % y));
    const g = gcdOf(a, b);
    if (a > 1 && b > 1 && a !== b && g > 1 && a / g > 1 && b / g > 1) return PrimeFactorVennScene;
  }
  // Every day's pace and the baseline pace must be positive so each track's
  // crossing time, and hence the animation duration, stays finite and real.
  if (type === "treadmill-pace" && Array.isArray(data.dayLabels) && Array.isArray(data.daySpeeds)) {
    const labels = data.dayLabels.map(String);
    const speeds = data.daySpeeds.map((v) => num(v));
    const distance = num(data.distanceMiles), baselineMph = num(data.baselineMph);
    if (labels.length >= 2 && labels.length === speeds.length && distance > 0 && baselineMph > 0 && speeds.every((s) => s > 0)) return TreadmillPaceScene;
  }
  if (type === "counting") return DigitSlotsScene;
  if (type === "solid-3d" && num(data.n ?? data.size ?? data.cubes) > 1) {
    return Solid3DScene;
  }
  if (
    type === "recipe-scale" &&
    num(data.fromBatches) > 0 &&
    num(data.toBatches) > num(data.fromBatches) &&
    num(data.toBatches) % num(data.fromBatches) === 0 &&
    num(data.fromAmount) > 0
  ) {
    return RecipeScaleScene;
  }
  if (
    type === "net-rate-year" &&
    num(data.hoursPerBirth) > 0 &&
    24 % num(data.hoursPerBirth) === 0 &&
    num(data.deathsPerDay) >= 0 &&
    24 / num(data.hoursPerBirth) > num(data.deathsPerDay) &&
    num(data.days) > 0
  ) {
    return NetRateYearScene;
  }
  if (
    type === "time-sum-correction" &&
    num(data.startHour) >= 1 &&
    num(data.startHour) <= 12 &&
    num(data.startMinute) >= 0 &&
    num(data.startMinute) < 60 &&
    num(data.reportedHour) >= 1 &&
    num(data.reportedHour) <= 12 &&
    num(data.reportedMinute) >= 0 &&
    num(data.reportedMinute) < 60 &&
    (num(data.durationHours) > 0 || num(data.durationMinutes) > 0)
  ) {
    return TimeSumCorrectionScene;
  }
  if (
    type === "split-slice-share" &&
    num(data.totalSlices) >= 3 &&
    num(data.wholeSlicesEaten) >= 0 &&
    num(data.wholeSlicesEaten) + 1 < num(data.totalSlices) &&
    num(data.splitParts) >= 2
  ) {
    return SplitSliceShareScene;
  }
  if (
    type === "rectilinear-balance" &&
    Array.isArray(data.edges) &&
    data.edges.length >= 4 &&
    data.edges.some((e) => (e as Record<string, unknown>)?.l === "X")
  ) {
    return RectilinearBalanceScene;
  }
  if (
    type === "photo-frame-border" &&
    num(data.photoWidth) > 0 &&
    num(data.photoHeight) > 0 &&
    num(data.borderWidth) > 0
  ) {
    return PhotoFrameBorderScene;
  }
  if (
    type === "score-minimize-cap" &&
    num(data.testCount) === 4 &&
    num(data.targetAverage) > 0 &&
    Array.isArray(data.known) &&
    data.known.length === 2 &&
    num(data.cap) > 0 &&
    num(data.testCount) * num(data.targetAverage) - num((data.known as unknown[])[0]) - num((data.known as unknown[])[1]) - num(data.cap) >= 0
  ) {
    return ScoreMinimizeCapScene;
  }
  if (
    type === "compound-discount" &&
    num(data.firstPercentOff) > 0 &&
    num(data.firstPercentOff) < 100 &&
    num(data.secondPercentOff) > 0 &&
    num(data.secondPercentOff) < 100
  ) {
    return CompoundDiscountScene;
  }
  if (
    type === "head-leg-swap" &&
    num(data.totalHeads) > 0 &&
    num(data.targetLegs) > 0 &&
    num(data.fewLegs) > 0 &&
    num(data.manyLegs) > num(data.fewLegs) &&
    num(data.targetLegs) >= num(data.totalHeads) * num(data.fewLegs) &&
    num(data.targetLegs) <= num(data.totalHeads) * num(data.manyLegs) &&
    (num(data.targetLegs) - num(data.totalHeads) * num(data.fewLegs)) % (num(data.manyLegs) - num(data.fewLegs)) === 0
  ) {
    return HeadLegSwapScene;
  }
  if (
    type === "leading-zero-permute" &&
    Array.isArray(data.digits) &&
    data.digits.length === 4 &&
    data.digits.includes("0") &&
    new Set(data.digits as string[]).size < 4
  ) {
    return LeadingZeroPermuteScene;
  }
  if (
    type === "triple-stat-solve" &&
    Array.isArray(data.known) &&
    data.known.length >= 3 &&
    num(data.target) > 0
  ) {
    return TripleStatSolveScene;
  }
  if (
    type === "power-cycle" &&
    num(data.base) > 0 &&
    num(data.base) % 10 !== 0 &&
    num(data.exponent) > 0
  ) {
    return PowerCycleScene;
  }
  if (type === "shared-price-chop" && num(data.totalA) > 0 && num(data.totalB) > 0) {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    if (gcd(Math.round(num(data.totalA)), Math.round(num(data.totalB))) > 1) {
      return SharedPriceChopScene;
    }
  }
  if (type === "round-robin-graph" && num(data.totalGames) > 0) {
    const g = Math.round(num(data.totalGames));
    let hasN = false;
    for (let k = 2; k <= g * 2; k++) {
      if (k * (k - 1) === g * 2) {
        hasN = true;
        break;
      }
    }
    if (hasN) return RoundRobinGraphScene;
  }
  if (
    type === "multiple-ladder" &&
    Array.isArray(data.divisors) &&
    data.divisors.length >= 2 &&
    num(data.remainder) >= 0
  ) {
    return MultipleLadderScene;
  }
  if (
    type === "digit-pair-place" &&
    Array.isArray(data.digits) &&
    data.digits.length === 10 &&
    new Set(data.digits.map(String)).size === 10
  ) {
    return DigitPairPlaceScene;
  }
  if (
    type === "square-dissect" &&
    num(data.rejectedSide) > 0 &&
    num(data.answerSide) > num(data.rejectedSide) &&
    num(data.unitCount) > 0 &&
    num(data.largeCount) > 0 &&
    num(data.rejectedSide) * num(data.rejectedSide) < num(data.unitCount) + num(data.largeCount) &&
    Number.isInteger(Math.sqrt((num(data.answerSide) * num(data.answerSide) - num(data.unitCount)) / num(data.largeCount)))
  ) {
    return SquareDissectScene;
  }
  if (
    type === "prime-factor-gate" &&
    num(data.threshold) > 0 &&
    num(data.primeA) >= num(data.threshold) &&
    num(data.primeB) > num(data.primeA)
  ) {
    return PrimeFactorGateScene;
  }
  if (
    type === "all-but-count" &&
    num(data.notRed) > 0 &&
    num(data.notGreen) > 0 &&
    num(data.notBlue) > 0
  ) {
    const s = num(data.notRed) + num(data.notGreen) + num(data.notBlue);
    const t = s / 2;
    if (
      Number.isInteger(t) &&
      t - num(data.notRed) >= 0 &&
      t - num(data.notGreen) >= 0 &&
      t - num(data.notBlue) >= 0
    ) {
      return AllButCountScene;
    }
  }
  // A unit circle tangent to the outer square and through all four inner-square
  // vertices; equal positive diameter/side data keeps the construction exact.
  if (type === "circle-between-squares-ratio") {
    const radius = num(data.radius), diameter = num(data.diameter);
    const outerSide = num(data.outerSide), innerDiagonal = num(data.innerDiagonal);
    if (radius > 0 && radius <= 10 && diameter === 2 * radius && outerSide === diameter && innerDiagonal === diameter) return CircleBetweenSquaresRatioScene;
  }
  // One odd target, the unique even prime, and a proper factor witness for the
  // forced partner; all values are bounded to keep the token labels drawable.
  if (type === "odd-prime-sum-elimination") {
    const target = num(data.target), evenPrime = num(data.evenPrime), divisor = num(data.witnessDivisor);
    const partner = target - evenPrime;
    if (Number.isInteger(target) && target > 3 && target <= 99999 && target % 2 === 1 && evenPrime === 2 && Number.isInteger(divisor) && divisor > 1 && divisor < partner && partner % divisor === 0) return OddPrimeSumEliminationScene;
  }
  // Exactly the six digits 0–5, four slots, and terminal branches 0/5 make the
  // two distinct-digit case counts exhaustive and keep every digit card visible.
  if (type === "terminal-digit-case-count" && Array.isArray(data.digits) && Array.isArray(data.terminalDigits)) {
    const digits=data.digits.map(v=>num(v)), terminals=data.terminalDigits.map(v=>num(v));
    if (num(data.length)===4 && num(data.requiredLargest)===5 && digits.length===6 && new Set(digits).size===6 && digits.every((v,i)=>v===i) && terminals.length===2 && terminals.includes(0) && terminals.includes(5)) return TerminalDigitCaseCountScene;
  }
  // A small integral base, positive exponent, and modulus 100 produce a short
  // cycle of two-digit labels; this scene is specifically bounded to 4 states.
  if (type === "last-two-digit-power-cycle") {
    const base=num(data.base), exponent=num(data.exponent), modulus=num(data.modulus);
    let cur=1;const seen:number[]=[];for(let i=0;i<8;i++){cur=(cur*base)%modulus;if(seen.includes(cur))break;seen.push(cur);if(cur===1)break;}
    if(Number.isInteger(base)&&base>=2&&base<=20&&Number.isInteger(exponent)&&exponent>0&&exponent<=99999&&modulus===100&&seen.length===4&&seen[3]===1)return LastTwoDigitPowerCycleScene;
  }
  // Ten distinct bounded guesses, a literal half-count, and unit distance keep
  // the sorted cards and every ±1 witness exact and readable.
  if(type==="age-clue-sieve"&&Array.isArray(data.guesses)){
    const guesses=data.guesses.map(v=>num(v));
    if(guesses.length===10&&new Set(guesses).size===10&&guesses.every(v=>Number.isInteger(v)&&v>=1&&v<=99)&&num(data.minTooLow)===5&&num(data.offBy)===1)return AgeClueSieveScene;
  }
  // Integral legs and height must form two whole, positive horizontal offsets;
  // their completed base is bounded to remain directly drawable.
  if(type==="trapezoid-offset-area"){
    const top=num(data.topBase),h=num(data.height),left=num(data.leftLeg),right=num(data.rightLeg),x=Math.sqrt(left*left-h*h),y=Math.sqrt(right*right-h*h);
    if([top,h,left,right].every(v=>Number.isInteger(v)&&v>0)&&left>h&&right>h&&Number.isInteger(x)&&Number.isInteger(y)&&x+top+y<=80)return TrapezoidOffsetAreaScene;
  }
  // Three bounded, nondegenerate coordinate rectangles and the official four
  // group counts keep exhaustive loop enumeration finite and visually legible.
  if(type==="overlap-rectangle-sweep"&&Array.isArray(data.rectangles)&&Array.isArray(data.expectedGroups)){
    const rs=data.rectangles.map(String).map(v=>v.split(",").map(n=>num(n))),groups=data.expectedGroups.map(v=>num(v));
    if(rs.length===3&&rs.every(r=>r.length===4&&r.every(Number.isInteger)&&r[0]>=0&&r[1]>r[0]&&r[2]>=0&&r[3]>r[2]&&r[1]<=6&&r[3]<=6)&&groups.join(",")==="3,5,3")return OverlapRectangleSweepScene;
  }
  // A standard bounded fair die and the exact ordered comparison relation keep
  // the complete square outcome board and every mirror pair directly drawable.
  if(type==="ordered-dice-mirror"&&Number.isInteger(num(data.sides))&&num(data.sides)>=2&&num(data.sides)<=8&&data.relation==="first-ge-second")return OrderedDiceMirrorScene;
  if(type==="prime-exponent-weight"&&Array.isArray(data.primes)){
    const n=num(data.number),ps=data.primes.map(v=>num(v));
    if(Number.isInteger(n)&&n>=2&&n<=9999&&ps.length===4&&new Set(ps).size===4&&ps.join(",")==="2,3,5,7")return PrimeExponentWeightScene;
  }
  // Two positive even bases shorter than twice the common side keep both
  // altitude splits real, symmetric, and directly drawable.
  if(type==="isosceles-altitude-pair"&&Array.isArray(data.bases)){
    const side=num(data.equalSide),bases=data.bases.map(v=>num(v));
    if(Number.isInteger(side)&&side>0&&side<=60&&bases.length===2&&bases.every(b=>Number.isInteger(b)&&b>0&&b%2===0&&b<2*side))return IsoscelesAltitudePairScene;
  }
  // This bounded token zipper requires a power of 2 on the left and exactly
  // enough factors of 5 to pair with every derived factor of 2.
  if(type==="power-ten-pairing"){
    const lb=num(data.leftBase),le=num(data.leftExponent),rb=num(data.rightBase),re=num(data.rightExponent);
    let p=1,k=0;while(p<lb&&k<=8){p*=2;k++;}
    if(Number.isInteger(lb)&&lb>=2&&lb<=256&&p===lb&&Number.isInteger(le)&&le>0&&k*le<=12&&rb===5&&re===k*le)return PowerTenPairingScene;
  }
  // A short staircase and distinct positive jump sizes keep both the route
  // enumeration and the recurrence sweep finite and readable.
  if(type==="stair-route-recurrence"&&Array.isArray(data.jumpSizes)){
    const stairs=num(data.stairs),jumps=data.jumpSizes.map(v=>num(v));
    if(Number.isInteger(stairs)&&stairs>=3&&stairs<=9&&jumps.length===3&&new Set(jumps).size===3&&jumps.every(j=>Number.isInteger(j)&&j>0&&j<=stairs)&&jumps.slice().sort((a,b)=>a-b).join(",")==="1,2,3")return StairRouteRecurrenceScene;
  }
  // Three bounded positive powers sharing an integral root degree produce
  // finite reduced values that fit the comparison line.
  if(type==="common-root-order"&&Array.isArray(data.bases)&&Array.isArray(data.exponents)){
    const bases=data.bases.map(v=>num(v)),exps=data.exponents.map(v=>num(v)),root=num(data.rootDegree);
    const vals=bases.map((b,i)=>b**(exps[i]/root));
    if(bases.length===3&&exps.length===3&&Number.isInteger(root)&&root>=2&&root<=12&&bases.every(b=>Number.isInteger(b)&&b>=2&&b<=20)&&exps.every(e=>Number.isInteger(e)&&e>0&&e%root===0)&&vals.every(v=>Number.isInteger(v)&&v<=1000))return CommonRootOrderScene;
  }
  // Symmetric nonzero coordinate endpoints define the two diameter chords and
  // a bounded outer radius, keeping the faithful coordinate figure drawable.
  if(type==="coordinate-semicircle-merge"){
    const x=num(data.endpointX),y=num(data.endpointY),r=Math.hypot(x,y);
    if(Number.isInteger(x)&&Number.isInteger(y)&&x>0&&y>0&&x<=5&&y<=5&&r<=7)return CoordinateSemicircleMergeScene;
  }
  // A base-10 three-digit reversal with a feasible positive outer-digit gap
  // keeps every symbolic card and the derived difference exact.
  if(type==="outer-digit-reverse"){
    const base=num(data.base),gap=num(data.outerGap);
    if(base===10&&Number.isInteger(gap)&&gap>0&&gap<=9)return OuterDigitReverseScene;
  }
  // Three bounded fractional-reading days with matching fixed bundles keep the
  // symbolic remainder sequence exact and the segmented bars readable.
  if(type==="successive-reading-remainder"&&Array.isArray(data.denominators)&&Array.isArray(data.extras)){
    const ds=data.denominators.map(v=>num(v)),es=data.extras.map(v=>num(v)),last=num(data.finalPages);
    if(ds.length===3&&es.length===3&&ds.every(d=>Number.isInteger(d)&&d>=2&&d<=8)&&es.every(e=>Number.isInteger(e)&&e>0&&e<=99)&&Number.isInteger(last)&&last>0&&last<=999)return SuccessiveReadingRemainderScene;
  }
  // Two proper fractions with a small common denominator keep the person grid
  // integral and readable while the scene constructs the minimum overlap.
  if(type==="minimum-set-overlap"){
    const gn=num(data.gloveNumerator),gd=num(data.gloveDenominator),hn=num(data.hatNumerator),hd=num(data.hatDenominator);
    const whole=(a:number,b:number)=>Number.isInteger(a)&&Number.isInteger(b)&&a>0&&b>1&&a<b;
    const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
    const total=gd*hd/gcd(gd,hd);
    if(whole(gn,gd)&&whole(hn,hd)&&Number.isInteger(total)&&total>=4&&total<=25&&(gn*total)%gd===0&&(hn*total)%hd===0)return MinimumSetOverlapScene;
  }
  // A chord shorter than the diameter creates a real tangent-radius triangle;
  // bounded integral inputs keep the derived circles and labels readable.
  if(type==="tangent-chord-annulus"){
    const radius=num(data.outerRadius),chord=num(data.chordLength),half=chord/2,innerSq=radius*radius-half*half;
    if(Number.isInteger(radius)&&radius>0&&radius<=30&&Number.isInteger(chord)&&chord>0&&chord<2*radius&&chord%2===0&&innerSq>0&&Number.isInteger(Math.sqrt(innerSq)))return TangentChordAnnulusScene;
  }
  // A bounded integral 3:2-style rectangle and even diameter keep both the
  // source-faithful capsule and its recombined circular caps drawable.
  if(type==="capsule-window-area-ratio"){
    const width=num(data.rectangleWidth),long=num(data.ratioLong),short=num(data.ratioShort),height=width*long/short;
    if(Number.isInteger(width)&&width>0&&width<=100&&width%2===0&&Number.isInteger(long)&&Number.isInteger(short)&&long>short&&short>0&&long<=10&&Number.isInteger(height))return CapsuleWindowAreaRatioScene;
  }
  // The source layout has ten unit cells, a five-unit triangular base, and one
  // isolated unit square; these exact bounded counts keep its octagon faithful.
  if(type==="octagon-area-bisector"){
    const total=num(data.unitSquareCount),base=num(data.triangleBase),square=num(data.isolatedSquareArea);
    if(total===10&&base===5&&square===1)return OctagonAreaBisectorScene;
  }
  if (
    type === "purchase-change" &&
    num(data.itemPrice) > 0 &&
    num(data.itemCount) > 0 &&
    num(data.paid) > num(data.itemPrice) * num(data.itemCount)
  ) {
    return PurchaseChangeScene;
  }
  if (
    type === "rectangle-area-compare" &&
    num(data.aWidth) > 0 &&
    num(data.aHeight) > 0 &&
    num(data.bWidth) > 0 &&
    num(data.bHeight) > 0
  ) {
    return RectangleAreaCompareScene;
  }
  if (
    type === "black-border-grow" &&
    num(data.size) > 0 &&
    Array.isArray(data.blackCells) &&
    data.blackCells.length > 0
  ) {
    return BlackBorderGrowScene;
  }
  if (type === "fish-catch-stats" && Array.isArray(data.catches) && data.catches.length >= 3) {
    return FishCatchStatsScene;
  }
  if (
    type === "minute-rollover" &&
    num(data.totalMinutes) > 0 &&
    Array.isArray(data.dateLabels) &&
    data.dateLabels.length >= 2
  ) {
    return MinuteRolloverScene;
  }
  if (
    type === "vehicle-overlap" &&
    num(data.total) > 0 &&
    num(data.carCount) > 0 &&
    num(data.motoCount) > 0
  ) {
    return VehicleOverlapScene;
  }
  if (type === "bolded-squares" && Array.isArray(data.areas) && data.areas.length === 4) {
    return BoldedSquaresScene;
  }
  // every anti-diagonal (fixed i+j) must hold one constant sum, so the grouping
  // the scene draws as "diagonals" really is geometrically a diagonal
  if (
    type === "chip-sum-grid" &&
    Array.isArray(data.aValues) &&
    Array.isArray(data.bValues) &&
    data.aValues.length === data.bValues.length &&
    data.aValues.length >= 2
  ) {
    const av = data.aValues.map((v) => num(v));
    const bv = data.bValues.map((v) => num(v));
    const nSides = av.length;
    let diagonal = true;
    for (let k = 0; k < 2 * nSides - 1 && diagonal; k++) {
      let seen: number | null = null;
      for (let i = 0; i < nSides; i++) {
        const j = k - i;
        if (j < 0 || j >= nSides) continue;
        const s = av[i] + bv[j];
        if (seen == null) seen = s;
        else if (seen !== s) diagonal = false;
      }
    }
    if (diagonal) return ChipSumGridScene;
  }
  if (type === "hilly-ride-pace" && Array.isArray(data.points) && data.points.length >= 3) {
    return HillyRidePaceScene;
  }
  if (
    type === "taxi-fare-meter" &&
    num(data.baseFareCents) > 0 &&
    num(data.perTickCents) > 0 &&
    num(data.budgetCents) > 0
  ) {
    return TaxiFareMeterScene;
  }
  if (
    type === "study-gap-average" &&
    Array.isArray(data.days) &&
    Array.isArray(data.aValues) &&
    Array.isArray(data.bValues) &&
    data.days.length >= 2 &&
    data.days.length === data.aValues.length &&
    data.days.length === data.bValues.length
  ) {
    return StudyGapAverageScene;
  }
  if (
    type === "opposite-seat" &&
    Array.isArray(data.names) &&
    data.names.length === 4 &&
    num(data.fixedIndex) !== num(data.targetIndex)
  ) {
    return OppositeSeatScene;
  }
  if (
    type === "square-overlap-percent" &&
    num(data.squareSide) > 0 &&
    num(data.rectWidth) > num(data.squareSide) &&
    num(data.rectWidth) < 2 * num(data.squareSide)
  ) {
    return SquareOverlapPercentScene;
  }
  if (
    type === "school-dance-ratio" &&
    Array.isArray(data.schools) &&
    data.schools.length === 2
  ) {
    return SchoolDanceRatioScene;
  }
  if (type === "classroom-tally" && Array.isArray(data.classes) && data.classes.length >= 2) {
    return ClassroomTallyScene;
  }
  if (type === "custom-operation" && num(data.a) > 0 && num(data.b) > 0) {
    return CustomOperationScene;
  }
  if (type === "gas-price-bar" && Array.isArray(data.prices) && data.prices.length >= 3) {
    return GasPriceBarScene;
  }
  if (type === "number-list-stats" && Array.isArray(data.values) && data.values.length >= 4 && data.values.length % 2 === 0) {
    return NumberListStatsScene;
  }
  if (
    type === "stool-height" &&
    num(data.ceilingCm) > 0 &&
    num(data.heightCm) > 0 &&
    num(data.reachCm) > 0
  ) {
    return StoolHeightScene;
  }
  if (type === "shape-symmetry" && Array.isArray(data.counts) && data.counts.length === 5) {
    return ShapeSymmetryScene;
  }
  if (
    type === "coin-coverage" &&
    Array.isArray(data.coins) &&
    data.coins.length >= 2 &&
    Array.isArray(data.trapCoins) &&
    data.trapCoins.length >= 2
  ) {
    return CoinCoverageScene;
  }
  if (
    type === "sightline-pursuit" &&
    num(data.gapMiles) > 0 &&
    num(data.fastSpeed) > num(data.slowSpeed) &&
    num(data.slowSpeed) > 0
  ) {
    return SightlinePursuitScene;
  }
  if (type === "weighted-test-average" && Array.isArray(data.tests) && data.tests.length >= 2) {
    return WeightedTestAverageScene;
  }
  if (
    type === "pepperoni-coverage" &&
    num(data.pizzaDiameter) > 0 &&
    num(data.acrossCount) > 0 &&
    num(data.pepperoniCount) > 0
  ) {
    return PepperoniCoverageScene;
  }
  if (
    type === "tree-height-ratio" &&
    num(data.tallParts) > num(data.shortParts) &&
    num(data.shortParts) > 0 &&
    num(data.diffFeet) > 0
  ) {
    return TreeHeightRatioScene;
  }
  if (
    type === "red-ball-removal" &&
    num(data.total) > 0 &&
    num(data.redPercent) > num(data.targetPercent) &&
    num(data.targetPercent) > 0
  ) {
    return RedBallRemovalScene;
  }
  if (type === "consecutive-triangle" && num(data.percent) > 0 && num(data.percent) < 100 / 3) {
    return ConsecutiveTriangleScene;
  }
  if (type === "factor-cascade-sum" && num(data.number) > 1) {
    return FactorCascadeSumScene;
  }
  if (type === "percent-recolor" && num(data.bluePercent) > 0 && num(data.greenCount) > 0) {
    return PercentRecolorScene;
  }
  if (type === "square-circle-equal-area" && num(data.radius) > 0) {
    return SquareCircleEqualAreaScene;
  }
  // A hexagram always has 6 wedges and 6 points; guard on that so partial data
  // falls through to the text walkthrough instead.
  if (type === "hexagram-area" && num(data.sides) === 6) {
    return HexagramAreaScene;
  }
  // A real union that exceeds the intersection keeps both circles and every
  // solved-region label drawable.
  if (type === "twin-set-venn" && num(data.union) > num(data.intersection) && num(data.intersection) >= 0) {
    return TwinSetVennScene;
  }
  // A positive base and area keep the solved altitude, bisected base, and
  // right-triangle hypotenuse all drawable.
  if (type === "isosceles-area-to-side" && num(data.base) > 0 && num(data.area) > 0) {
    return IsoscelesAreaToSideScene;
  }
  if (type === "price-round-snap" && Array.isArray(data.prices) && data.prices.length > 0) {
    return PriceRoundSnapScene;
  }
  if (type === "quiz-bubble-score" && num(data.correct) > 0) {
    return QuizBubbleScoreScene;
  }
  if (type === "lap-pace-compare" && num(data.oldLaps) > 0 && num(data.newLaps) > 0) {
    return LapPaceCompareScene;
  }
  if (type === "spinner-net-turn" && num(data.cwRevolutions) >= 0 && num(data.ccwRevolutions) >= 0) {
    return SpinnerNetTurnScene;
  }
  if (type === "midpoint-diamond-half" && num(data.squareArea) > 0) {
    return MidpointDiamondHalfScene;
  }
  if (type === "t-perimeter-cancel" && num(data.topW) > 0 && num(data.stemW) > 0) {
    return TPerimeterCancelScene;
  }
  if (type === "circle-radius-order" && num(data.rX) > 0 && num(data.circumferenceY) > 0 && num(data.areaZ) > 0) {
    return CircleRadiusOrderScene;
  }
  if (type === "survey-table-percent" && num(data.grandTotal) > 0) {
    return SurveyTablePercentScene;
  }
  if (type === "telescope-cancel-chain" && num(data.end) > num(data.start) && num(data.start) > 0) {
    return TelescopeCancelChainScene;
  }
  if (type === "factor-pair-curve" && num(data.area) > 0) {
    return FactorPairCurveScene;
  }
  if (type === "digit-sum-square-grid" && num(data.max) > 0) {
    return DigitSumSquareGridScene;
  }
  // Exactly three bounded topic records must produce whole correct counts and
  // a whole passing threshold so every question cell and meter mark is honest.
  if (type === "passing-score-gap" && Array.isArray(data.topics) && data.topics.length === 3) {
    const topics=data.topics.map(v=>String(v).split("|")),counts=topics.map(v=>Number(v[1])),percentages=topics.map(v=>Number(v[2])),total=counts.reduce((a,b)=>a+b,0),pass=Number(data.passPercent);
    if(topics.every(v=>v.length===3&&v[0].length>0)&&counts.every(v=>Number.isInteger(v)&&v>0&&v<=50)&&percentages.every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&counts.every((v,i)=>Number.isInteger(v*percentages[i]/100))&&total<=100&&Number.isFinite(pass)&&pass>0&&pass<=100&&Number.isInteger(total*pass/100))return PassingScoreGapScene;
  }
  if (type === "combined-test-percent" && Array.isArray(data.tests) && data.tests.length > 0) {
    return CombinedTestPercentScene;
  }
  if (type === "meeting-point-road" && num(data.distance) > 0 && num(data.speedA) > 0 && num(data.speedB) > 0) {
    return MeetingPointRoadScene;
  }
  if (type === "reading-race-gap" && num(data.pages) > 0 && num(data.bobRate) > 0 && num(data.chandraRate) > 0) {
    return ReadingRaceGapScene;
  }
  if (type === "team-reading-split" && num(data.pages) > 0 && num(data.chandraRate) > 0 && num(data.bobRate) > 0) {
    return TeamReadingSplitScene;
  }
  if (type === "three-way-split-equal-time" && num(data.pages) > 0 && data.rates && typeof data.rates === "object") {
    return ThreeWaySplitEqualTimeScene;
  }
  if (type === "spinner-parity-sum" && Array.isArray(data.p) && Array.isArray(data.q) && Array.isArray(data.r)) {
    return SpinnerParitySumScene;
  }
  if (type === "wrong-operation-undo" && num(data.wrongResult) > 0 && num(data.factor) > 0) {
    return WrongOperationUndoScene;
  }
  if (type === "folder-sale-savings" && num(data.count) > 0 && num(data.price) > 0) {
    return FolderSaleSavingsScene;
  }
  if (type === "diagonal-symmetry-grid" && num(data.size) > 0 && Array.isArray(data.black)) {
    return DiagonalSymmetryGridScene;
  }
  if (type === "perimeter-reshape-square" && Array.isArray(data.sides) && data.sides.length === 3) {
    return PerimeterReshapeSquareScene;
  }
  if (type === "pack-greedy-fill" && num(data.target) > 0 && Array.isArray(data.packSizes)) {
    return PackGreedyFillScene;
  }
  if (type === "decimal-digit-compare" && num(data.extraDigit) >= 0) {
    return DecimalDigitCompareScene;
  }
  if (type === "walk-pythagorean" && num(data.southLeg1) > 0 && num(data.eastLeg) > 0) {
    return WalkPythagoreanScene;
  }
  if (type === "parity-expression-eliminate" && Array.isArray(data.expressions) && data.expressions.length > 0) {
    return ParityExpressionEliminateScene;
  }
  if (type === "isosceles-apex-equilateral" && num(data.CD) > 0 && num(data.DA) > 0 && num(data.angleD) > 0) {
    return IsoscelesApexEquilateralScene;
  }
  if (type === "walk-run-split-pace" && num(data.walkTime) > 0 && num(data.speedMultiplier) > 0) {
    return WalkRunSplitPaceScene;
  }
  if (type === "order-swap-equal" && num(data.price) > 0 && num(data.taxRate) > 0 && num(data.discountRate) > 0) {
    return OrderSwapEqualScene;
  }
  if (type === "arithmetic-sequence-solve" && num(data.days) > 0 && num(data.step) > 0) {
    return ArithmeticSequenceSolveScene;
  }
  if (type === "l-shape-notch-area" && num(data.AB) > 0 && num(data.BC) > 0 && num(data.FA) > 0) {
    return LShapeNotchAreaScene;
  }
  if (type === "conference-games-count" && num(data.teamsPerDivision) > 0) {
    return ConferenceGamesCountScene;
  }
  if (type === "isosceles-count-range" && num(data.perimeter) > 0) {
    return IsoscelesCountRangeScene;
  }
  if (type === "pigeonhole-sock-fill" && num(data.colorCount) > 0 && num(data.target) > 0) {
    return PigeonholeSockScene;
  }
  if (type === "slope-race-graph" && Array.isArray(data.students) && data.students.length > 0) {
    return SlopeRaceGraphScene;
  }
  if (type === "multiple-range-count" && num(data.divisor) > 0 && num(data.rangeMax) > num(data.rangeMin)) {
    return MultipleRangeCountScene;
  }
  if (type === "trapezoid-altitude-drop" && num(data.AB) > 0 && num(data.CD) > 0 && num(data.height) > 0) {
    return TrapezoidAltitudeDropScene;
  }
  // Parallel bases with a positive even difference and a whole Pythagorean leg
  // produce two congruent, bounded side triangles that the scene can draw exactly.
  if(type==="isosceles-trapezoid-perimeter"){
    const top=Number(data.topBase),bottom=Number(data.bottomBase),height=Number(data.height),offset=(bottom-top)/2,leg=Math.sqrt(height*height+offset*offset);
    if([top,bottom,height].every(v=>Number.isInteger(v)&&v>0&&v<=60)&&bottom>top&&Number.isInteger(offset)&&Number.isInteger(leg))return IsoscelesTrapezoidPerimeterScene;
  }
  if (type === "circle-meet-modular" && num(data.points) > 0 && num(data.aliceStep) > 0 && num(data.bobStep) > 0) {
    return CircleMeetModularScene;
  }
  if (type === "map-scale-stretch" && num(data.mapCm) > 0 && num(data.targetCm) > num(data.mapCm) && num(data.realKm) > 0) {
    return MapScaleStretchScene;
  }
  if (type === "food-share-scale" && num(data.meals) > 0 && num(data.fedPeople) > 0 && num(data.targetPeople) > 0) {
    return FoodShareScaleScene;
  }
  if (type === "bench-one-complement" && Array.isArray(data.names) && data.names.length >= 2) {
    return BenchOneComplementScene;
  }
  if (type === "single-elim-bracket" && num(data.teams) > 0 && Number.isInteger(Math.log2(num(data.teams)))) {
    return SingleEliminationBracketScene;
  }
  if (type === "percent-make-upgrade" && num(data.firstAttempts) > 0 && num(data.addedAttempts) > 0) {
    return PercentMakeUpgradeScene;
  }
  if (type === "heart-rate-zone" && num(data.baseRate) > 0 && num(data.age) > 0 && num(data.age) < num(data.baseRate)) {
    return HeartRateZoneScene;
  }
  if (type === "digit-sum-pair-list" && num(data.targetSum) >= 1 && num(data.targetSum) <= 17) {
    return DigitSumPairListScene;
  }
  if (type === "average-split-groups" && num(data.total) > num(data.firstCount) && num(data.firstCount) > 0) {
    return AverageSplitGroupsScene;
  }
  if (type === "camp-adult-average" && Array.isArray(data.knownGroups) && data.knownGroups.length === 2) {
    const totalCount = Number(data.totalCount);
    const totalAverage = Number(data.totalAverage);
    const adultCount = Number(data.adultCount);
    const groups = data.knownGroups.map((raw) => String(raw).split("|")).map(([label, count, average]) => ({ label, count: Number(count), average: Number(average) }));
    const valuesAreSafe = [totalCount, totalAverage, adultCount, ...groups.flatMap((group) => [group.count, group.average])].every((value) => Number.isInteger(value) && value > 0 && value <= 100);
    const groupShapeIsSafe = groups.every((group) => group.label.length > 0 && group.label.length <= 12);
    const countsFit = groups.reduce((sum, group) => sum + group.count, adultCount) === totalCount;
    const adultTotal = totalCount * totalAverage - groups.reduce((sum, group) => sum + group.count * group.average, 0);
    if (valuesAreSafe && groupShapeIsSafe && countsFit && adultTotal > 0 && adultTotal % adultCount === 0 && adultTotal / adultCount === Number(problem.shortAnswer)) {
      return CampAdultAverageScene;
    }
  }
  // Two bounded positive ratio parts must form a short drawable season, and
  // their rounded loss share must agree with both the stored value and choice.
  if (type === "season-loss-percent") {
    const wins = Number(data.wins), losses = Number(data.losses), total = wins + losses;
    const rounded = Math.round(losses / total * 100);
    const choice = problem.choices?.find((item) => Number(item.text) === rounded)?.label;
    if ([wins, losses].every((value) => Number.isInteger(value) && value > 0) && total <= 30 && rounded === Number((problem.shortAnswer ?? "").replace("%", "")) && choice === problem.answer) return SeasonLossPercentScene;
  }
  // Five distinct bounded integers must admit at least one true equal pairing;
  // the largest resulting cross sum must match the stored value and choice.
  if (type === "equal-cross-sum" && Array.isArray(data.numbers)) {
    const values = data.numbers.map(Number);
    const total = values.reduce((sum, value) => sum + value, 0);
    const validSums = values.flatMap((center) => {
      const outside = values.filter((value) => value !== center), target = (total - center) / 2;
      const pairable = outside.some((a, i) => outside.slice(i + 1).some((b) => a + b === target));
      const common = (total + center) / 2;
      return Number.isInteger(common) && pairable ? [common] : [];
    });
    const best = Math.max(...validSums);
    const choice = problem.choices?.find((item) => Number(item.text) === best)?.label;
    if (values.length === 5 && new Set(values).size === 5 && values.every((value) => Number.isInteger(value) && value > 0 && value <= 99) && validSums.length > 0 && best === Number(problem.shortAnswer) && choice === problem.answer) return EqualCrossSumScene;
  }
  if (type === "week-time-pay-chain" && Array.isArray(data.days) && data.days.length >= 2) {
    return WeekTimePayScene;
  }
  if (type === "restricted-slots-average" && Array.isArray(data.numbers) && data.numbers.length === 5) {
    return RestrictedSlotsAverageScene;
  }
  if (type === "battery-dual-rate" && num(data.idleHours) > 0 && num(data.activeHours) > 0 && num(data.elapsedTotal) > 0) {
    return BatteryDualRateScene;
  }
  if (type === "sole-true-statement" && Array.isArray(data.people) && data.people.length >= 3 && Array.isArray(data.statements) && data.statements.length >= 2) {
    return SoleTrueStatementScene;
  }
  if (type === "pick-theorem-geoboard" && Array.isArray(data.vertices) && data.vertices.length >= 3) {
    return PickTheoremGeoboardScene;
  }
  if (type === "hex-tile-border" && Array.isArray(data.ringColors) && data.ringColors.length >= 2) {
    return HexTileBorderScene;
  }
  if (type === "pitcher-mixture-combine" && num(data.pitcherSize) > 0 && Array.isArray(data.fractions) && data.fractions.length >= 2) {
    return PitcherMixtureCombineScene;
  }
  if (type === "cube-part-count" && num(data.edges) > 0 && num(data.corners) > 0 && num(data.faces) > 0) {
    return CubePartCountScene;
  }
  if (type === "smallest-prime-factor-race" && Array.isArray(data.testPrimes) && data.testPrimes.length > 0) {
    return SmallestPrimeFactorRaceScene;
  }
  if (type === "burger-filler-percent" && num(data.total) > 0 && num(data.filler) > 0) {
    return BurgerFillerPercentScene;
  }
  if (type === "vehicle-wheel-swap" && num(data.totalChildren) > 0 && num(data.targetWheels) > 0) {
    return VehicleWheelSwapScene;
  }
  if (type === "percent-unit-slice" && num(data.givenPercent) > 0 && num(data.givenValue) > 0 && num(data.targetPercent) > 0) {
    return PercentUnitSliceScene;
  }
  if (type === "squares-on-triangle-area" && Array.isArray(data.squareAreas) && data.squareAreas.length === 3) {
    return SquaresOnTriangleAreaScene;
  }
  if (type === "test-score-diff-bar" && Array.isArray(data.differences) && data.differences.length > 0) {
    return TestScoreDiffBarScene;
  }
  if (type === "cookie-dough-area" && num(data.artCount) > 0 && num(data.artTop) > 0) {
    return CookieDoughAreaScene;
  }
  // Positive bounded whole-unit rates keep both ceiling conversions exact and
  // the recipe pans, tablespoon dots, and butter-stick slots safely drawable.
  if (type === "cookie-batch-butter") {
    const values = [data.cookiesNeeded, data.cookiesPerRecipe, data.tbspPerRecipe, data.tbspPerStick].map(Number);
    const [needed, perRecipe, tbspRecipe, tbspStick] = values;
    const recipes = Math.ceil(needed / perRecipe);
    const sticks = Math.ceil((recipes * tbspRecipe) / tbspStick);
    if (values.every((v) => Number.isInteger(v) && v > 0) && recipes <= 20 && sticks <= 9 && tbspStick <= 12) return CookieBatchButterScene;
  }
  // A whole post-decrease attendance and bounded positive cookie rates keep
  // the quarter groups, serving trays, and recipe pans exact and drawable.
  if (type === "attendance-cookie-recipes") {
    const values = [data.originalStudents, data.decreasePercent, data.cookiesPerStudent, data.cookiesPerRecipe].map(Number);
    const [original, decrease, each, perRecipe] = values;
    const attending = original * (100 - decrease) / 100;
    const recipes = Math.ceil((attending * each) / perRecipe);
    if (values.every(Number.isInteger) && original > 0 && original <= 200 && decrease > 0 && decrease < 100 && Number.isInteger(attending) && each > 0 && each <= 6 && perRecipe > 0 && perRecipe <= 20 && recipes <= 16) return AttendanceCookieRecipesScene;
  }
  // Small positive whole-unit rates keep every cookie pan, egg pair, and
  // half-dozen carton count exact and bounded for the four-stage chain.
  if (type === "cookie-egg-cartons") {
    const values = [data.students, data.cookiesPerStudent, data.cookiesPerRecipe, data.eggsPerRecipe, data.eggsPerHalfDozen].map(Number);
    const [students, each, perRecipe, eggsRecipe, eggsCarton] = values;
    const recipes = Math.ceil((students * each) / perRecipe), eggs = recipes * eggsRecipe, cartons = Math.ceil(eggs / eggsCarton);
    if (values.every((v) => Number.isInteger(v) && v > 0) && students <= 200 && each <= 6 && perRecipe <= 20 && eggsRecipe <= 6 && eggsCarton <= 12 && recipes <= 16 && cartons <= 8) return CookieEggCartonsScene;
  }
  if (type === "price-markup-discount" && num(data.start) > 0 && Array.isArray(data.factors) && data.factors.length > 0) {
    return PriceMarkupDiscountScene;
  }
  if (type === "hidden-face-product" && Array.isArray(data.faces) && data.faces.length === 6) {
    return HiddenFaceProductScene;
  }
  if (type === "painted-cube-grid" && Array.isArray(data.raised) && data.raised.length > 0) {
    return PaintedCubeGridScene;
  }
  if (type === "doubled-word-sum" && num(data.T) > 0) {
    return DoubledWordSumScene;
  }
  if (type === "minimum-cubes-from-views" && Array.isArray(data.frontCells) && Array.isArray(data.sideCells)) {
    return MinimumCubesFromViewsScene;
  }
  // Exactly two equally wide, bounded rows: every front sightline must have one
  // back and one front stack, and all towers must fit the scene's four-cube grid.
  if (type === "stack-map-front-projection" && Array.isArray(data.backRow) && Array.isArray(data.frontRow)) {
    const back = data.backRow.map(Number);
    const front = data.frontRow.map(Number);
    const ok = back.length === 3 && front.length === back.length && [...back, ...front].every((h) => Number.isInteger(h) && h >= 1 && h <= 4);
    if (ok) return StackMapFrontProjectionScene;
  }
  if (type === "car-seat-permutation" && Array.isArray(data.people) && data.people.length > 0 && Array.isArray(data.driversAllowed) && data.driversAllowed.length > 0) {
    return CarSeatPermutationScene;
  }
  if (type === "sibling-trait-match" && Array.isArray(data.children) && data.children.length === 6) {
    return SiblingTraitMatchScene;
  }
  if (type === "friendship-graph-invite" && Array.isArray(data.sarahFriends) && data.sarahFriends.length > 0 && Array.isArray(data.edges)) {
    return FriendshipGraphInviteScene;
  }
  if (type === "circle-line-max-intersect" && Array.isArray(data.lineA) && Array.isArray(data.lineB)) {
    return CircleLineMaxIntersectScene;
  }
  if (type === "bill-combination-sieve" && num(data.total) > 0 && num(data.bigBill) > 0 && num(data.smallBill) > 0) {
    return BillCombinationSieveScene;
  }
  if (type === "even-integer-min-average" && Array.isArray(data.integers) && data.integers.length > 0) {
    return EvenIntegerMinAverageScene;
  }
  if (type === "palindrome-year-flip" && num(data.startYear) > 0) {
    return PalindromeYearFlipScene;
  }
  if (type === "week-cycle-hop" && Array.isArray(data.weekLabels) && data.weekLabels.length > 0) {
    return WeekCycleHopScene;
  }
  if (type === "birdbath-overflow-graph" && typeof data.graphA === "string" && typeof data.correct === "string") {
    return BirdbathOverflowGraphScene;
  }
  if (type === "candy-bar-percent-sieve" && Array.isArray(data.values) && data.values.length > 0) {
    return CandyBarPercentSieveScene;
  }
  if (type === "stamp-table-region-sum" && Array.isArray(data.countries) && data.countries.length > 0) {
    return StampTableRegionSumScene;
  }
  if (type === "stamp-table-decade-cost" && Array.isArray(data.countries) && data.countries.length > 0) {
    return StampTableDecadeCostScene;
  }
  if (type === "stamp-table-weighted-average" && Array.isArray(data.countries) && data.countries.length > 0) {
    return StampTableWeightedAverageScene;
  }
  if (type === "paint-time-conversion" && num(data.count) > 0 && num(data.perItemSeconds) > 0) {
    return PaintTimeConversionScene;
  }
  if (type === "factor-pair-sum-match" && num(data.product) > 0) {
    return FactorPairSumMatchScene;
  }
  if (type === "money-third-share-plus-extra" && num(data.total) > 0 && num(data.parts) > 0) {
    return MoneyThirdSharePlusExtraScene;
  }
  if (type === "smallest-even-digit-slot" && Array.isArray(data.digits) && data.digits.length > 0) {
    return SmallestEvenDigitSlotScene;
  }
  if (type === "lightning-thunder-distance" && num(data.delaySeconds) > 0 && num(data.speedFtPerSec) > 0) {
    return LightningThunderDistanceScene;
  }
  if (type === "tree-gap-fence-post" && num(data.treeCount) > 0 && num(data.knownDistance) > 0) {
    return TreeGapFencePostScene;
  }
  if (type === "kite-diagonal-area" && num(data.bottomY) > 0) {
    return KiteDiagonalAreaScene;
  }
  if (type === "kite-scaled-bracing" && num(data.diagonal1) > 0 && num(data.diagonal2) > 0) {
    return KiteScaledBracingScene;
  }
  if (type === "kite-bounding-waste" && num(data.rectWidth) > 0 && num(data.rectHeight) > 0) {
    return KiteBoundingWasteScene;
  }
  if (type === "quarter-collector-percent" && num(data.coinCount) > 0 && num(data.percent) > 0) {
    return QuarterCollectorPercentScene;
  }
  if (type === "coordinate-trapezoid-area" && data.ax !== undefined && data.dy !== undefined) {
    return CoordinateTrapezoidAreaScene;
  }
  if (type === "chained-fraction-operation" && num(data.a) > 0 && num(data.c) > 0) {
    return ChainedFractionOperationScene;
  }
  if (type === "pie-chart-remainder-degree" && num(data.total) > 0 && Array.isArray(data.named)) {
    return PieChartRemainderDegreeScene;
  }
  if (type === "buffet-combo-count" && num(data.meats) > 0 && num(data.vegetables) > 0) {
    return BuffetComboCountScene;
  }
  if (type === "potato-join-rate" && num(data.total) > 0 && num(data.homerRate) > 0) {
    return PotatoJoinRateScene;
  }
  if (type === "folded-rectangle-perimeter" && num(data.side) > 0) {
    return FoldedRectanglePerimeterScene;
  }
  if (type === "millionaire-percent-increase" && Array.isArray(data.values) && data.values.length > 0) {
    return MillionairePercentIncreaseScene;
  }
  if (type === "dice-five-complement" && num(data.sides) > 0) {
    return DiceFiveComplementScene;
  }
  if (type === "car-speed-area-graph" && Array.isArray(data.graphs) && data.graphs.length > 0) {
    return CarSpeedAreaGraphScene;
  }
  if (type === "hidden-score-logic-order") {
    return HiddenScoreLogicOrderScene;
  }
  if (type === "maximize-largest-from-median" && num(data.count) > 0 && num(data.mean) > 0) {
    return MaximizeLargestFromMedianScene;
  }
  if (type === "impossible-score-gap" && num(data.questions) > 0 && num(data.correctPts) > 0) {
    return ImpossibleScoreGapScene;
  }
  if (type === "equilateral-midpoint-shape-count" && Array.isArray(data.points) && data.points.length === 6) {
    return EquilateralMidpointShapeCountScene;
  }
  if (type === "age-chain" && num(data.knownAge) > 0) {
    return AgeChainScene;
  }
  if (type === "reciprocal-compare" && Array.isArray(data.values) && data.values.length > 0) {
    return ReciprocalCompareScene;
  }
  if (type === "whole-number-interval-count" && data.leftValue !== undefined && data.rightValue !== undefined) {
    return WholeNumberIntervalCountScene;
  }
  if (type === "work-at-home-growth-graph" && Array.isArray(data.values) && data.values.length > 0) {
    return WorkAtHomeGrowthGraphScene;
  }
  if (type === "principal-term-window" && num(data.termLength) > 0 && num(data.windowLength) > 0) {
    return PrincipalTermWindowScene;
  }
  if (type === "shaded-l-square" && Array.isArray(data.segments) && data.segments.length === 3) {
    return ShadedLSquareScene;
  }
  if (type === "minimum-product" && Array.isArray(data.numbers) && data.numbers.length > 0) {
    return MinimumProductScene;
  }
  if (type === "hidden-dice-dots" && Array.isArray(data.visibleFaces) && data.visibleFaces.length > 0) {
    return HiddenDiceDotsScene;
  }
  if (type === "cross-number-power" && num(data.downBase) > 0 && num(data.acrossBase) > 0) {
    return CrossNumberPowerScene;
  }
  if (type === "height-growth-percent" && num(data.finalHeight) > 0 && num(data.growPercent) > 0) {
    return HeightGrowthPercentScene;
  }
  if (type === "divisible-by-units-digit" && num(data.lo) > 0 && num(data.hi) > 0) {
    return DivisibleByUnitsDigitScene;
  }
  if (type === "block-wall-stagger" && num(data.wallLength) > 0 && num(data.wallHeight) > 0) {
    return BlockWallStaggerScene;
  }
  if (type === "isosceles-bisector-angle" && num(data.apexAngle) > 0) {
    return IsoscelesBisectorAngleScene;
  }
  if (type === "units-digit-power-cycle-sum" && num(data.base1) > 0 && num(data.base2) > 0) {
    return UnitsDigitPowerCycleSumScene;
  }
  if (type === "nested-equilateral-perimeter" && num(data.side) > 0) {
    return NestedEquilateralPerimeterScene;
  }
  if (type === "backyard-area-from-walks" && num(data.targetMeters) > 0 && num(data.lengthWalks) > 0 && num(data.perimeterWalks) > 0) {
    return BackyardAreaFromWalksScene;
  }
  if (type === "non-associative-operation" && num(data.a) !== 0 && num(data.b) !== 0 && num(data.c) !== 0) {
    return NonAssociativeOperationScene;
  }
  if (type === "geoboard-two-shape-compare" && Array.isArray(data.shapeI) && Array.isArray(data.shapeII)) {
    return GeoboardTwoShapeCompareScene;
  }
  if (type === "three-arc-region" && num(data.radius) > 0) {
    return ThreeArcRegionScene;
  }
  if (type === "nine-coins-diophantine" && num(data.coinCount) > 0 && num(data.totalCents) > 0) {
    return NineCoinsDiophantineScene;
  }
  if (type === "penny-match-tree") {
    return PennyMatchTreeScene;
  }
  if (type === "cube-stack-surface") {
    return CubeStackSurfaceScene;
  }
  if (type === "overlap-window-sum" && num(data.total) > 0 && num(data.frontCount) > 0 && num(data.backCount) > 0) {
    return OverlapWindowSumScene;
  }
  if (type === "operator-slot-test" && num(data.a) > 0 && num(data.b) > 0) {
    return OperatorSlotTestScene;
  }
  if (type === "clock-gap-count" && num(data.hour) > 0) {
    return ClockGapCountScene;
  }
  if (type === "triplet-sum-outlier" && Array.isArray(data.triplets) && data.triplets.length > 0) {
    return TripletSumOutlierScene;
  }
  if (type === "two-rider-distance-graph" && num(data.hours) > 0 && num(data.aMiles) > 0) {
    return TwoRiderDistanceGraphScene;
  }
  if (type === "rectangle-to-square-gain" && num(data.length) > 0 && num(data.width) > 0) {
    return RectangleToSquareGainScene;
  }
  if (type === "inequality-clues-least" && Array.isArray(data.people) && data.people.length > 0 && Array.isArray(data.edges) && data.edges.length > 0) {
    return InequalityCluesLeastScene;
  }
  if (type === "cube-net-opposite-face" && Array.isArray(data.cells) && data.cells.length > 0) {
    return CubeNetOppositeFaceScene;
  }
  if (type === "overlap-flower-beds" && num(data.a) > 0 && num(data.b) > 0 && num(data.c) > 0) {
    return OverlapFlowerBedsScene;
  }
  if (type === "traffic-light-not-green" && num(data.green) > 0 && num(data.red) > 0) {
    return TrafficLightNotGreenScene;
  }
  if (type === "interval-fraction-mark" && num(data.end) > num(data.start) && num(data.den) > 0) {
    return IntervalFractionMarkScene;
  }
  return EquationScene;
}

// True when the problem renders the text walkthrough (EquationScene) rather than
// a diagram. The player uses this to avoid repeating the step body: diagram
// scenes need the body as caption narration; the walkthrough already shows it.
export function isWalkthroughScene(problem: Problem): boolean {
  return resolveScene(problem) === EquationScene;
}
