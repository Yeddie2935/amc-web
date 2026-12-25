import type { Problem, SolutionStep } from "../types/amc";

// Editorial replacements for written reasoning only. Keep original statements,
// answers, diagrams, and shared animation content unchanged.
const reviewed: Partial<Record<string, SolutionStep[]>> = {
  "amc8-1999-06": [
    {"title":"Set up the comparisons","body":"All five people have different amounts of money."},
    {"title":"Read the first clue","body":"Flo has more than Jo and Bo."},
    {"title":"Read the second clue","body":"Bo and Coe each have more than Moe."},
    {"title":"Read the third clue","body":"Jo also has more than Moe, but less than Bo."},
    {"title":"Compare all four with Moe","body":"Bo, Coe and Jo are directly above Moe. Flo has more than Bo, who has more than Moe, so Flo also has more than Moe. Thus Moe has the least."},
  ],
  "amc8-1999-08": [
    {"title":"Read the net","body":"Treat G as the front face. B is immediately above it; R is to the left of B."},
    {"title":"Fold B upward","body":"B folds up into the top face of the cube."},
    {"title":"Fold the row around the sides","body":"Y folds to the right face and O folds around Y to become the back face."},
    {"title":"Fold W underneath","body":"W is attached to the lower edge of Y, so it folds under the cube to the bottom face."},
    {"title":"Compare top and bottom","body":"The top face is B and the bottom face is W. Therefore B is opposite W."},
  ],
  "amc8-1999-15": [
    {"title":"Count the original plates","body":"There are 5 choices for the first letter, 3 for the second, and 4 for the third.","equation":"5 × 3 × 4 = 60"},
    {"title":"Put both new letters into one set","body":"The three totals are 7×3×4=84, 5×5×4=100, and 5×3×6=90."},
    {"title":"Put one new letter into each of two sets","body":"The three totals are 6×4×4=96, 6×3×5=90, and 5×4×5=100. Across all six possibilities, 100 is the maximum."},
    {"title":"Find the increase","body":"100 − 60 = 40 additional plates."},
  ],
  "amc8-1999-21": [
    {"title":"Mark the relevant intersections","body":"Call the crossing of the horizontal and steep line P, the crossing of the steep and falling diagonal Q, the central intersection of the diagonals R, and the bottom-left tip S. Triangle SQR has S angle 40° and R angle 70° supplementary to 110°."},
    {"title":"Find angle Q","body":"In triangle SQR, Q=180°−40°−70°=70°. The angle at Q of triangle APQ is vertically opposite this angle, so it is also 70°."},
    {"title":"Finish triangle APQ","body":"At P, the angle adjacent to 100° is 80°. Adding angles in triangle APQ gives A=180°−80°−70°=30°."},
  ],
  "amc8-2000-05": [
    {"title":"Fit four terms into the window","body":"Start the eight-year period in the final year of one principal's term. The second and third principals serve the next six years; the fourth begins in year eight."},
    {"title":"Prove five cannot fit","body":"Five consecutive principals would require the middle three to finish their whole three-year terms within the eight-year window, already nine years. Thus four is maximal."},
  ],
  "amc8-2000-06": [
    {"title":"Locate the shaded L","body":"Only the strips to the left and below the central 3-by-3 square are shaded; the upper-right L is not shaded."},
    {"title":"Enclose just the shaded L","body":"The smallest surrounding square has side 1 + 3 = 4, so its area is 16."},
    {"title":"Identify the unshaded center","body":"The central square, side 3, is the only part of this 4-by-4 square that is unshaded. Its area is 9."},
    {"title":"Subtract the center","body":"The shaded area is 16 − 9 = 7 square units. Equivalently, the two 3-by-1 arms and the 1-by-1 corner have total area 7."},
  ],
  "amc8-2000-12": [
    {"title":"Find a lower bound per row","body":"A 100-foot row needs at least 50 blocks. If it uses exactly 50, every block is 2 feet long, so the joins are at every even foot."},
    {"title":"Respect staggering","body":"Adjacent rows cannot both use only 50 blocks because then their joins coincide. Among seven rows at most four rows can use exactly 50; the other three must use at least 51."},
    {"title":"Build a minimum arrangement","body":"Alternate fifty two-foot blocks with rows made of forty-nine two-foot blocks and one one-foot block at each end. All joins stagger and both wall ends align."},
    {"title":"Count the blocks","body":"Four 50-block rows and three 51-block rows achieve the bound of 353.","equation":"4 × 50 + 3 × 51 = 353"},
  ],
  "amc8-2000-18": [
    {"title":"Compute both areas","body":"Divide I horizontally along the segment from (0,1) to (1,1), and II from (2,3) to (3,3). Each is two triangles with unit base and unit altitude, one on either side, for area 1."},
    {"title":"Measure the boundaries","body":"I has two vertical unit sides and two diagonals of unit squares, lengths √2, so perimeter 2+2√2. II has one unit side, two unit-square diagonals, and one diagonal spanning two columns and one row, length √5."},
    {"title":"Compare","body":"II has perimeter 1+2√2+√5, larger than I because √5>1. Both have area 1 and I has the smaller perimeter."},
  ],
  "amc8-2000-19": [
    {"title":"Split the curved figure","body":"Join B to D with a horizontal diameter of length 10. Above it is a semicircle of radius 5, with area 25π/2."},
    {"title":"Enclose the lower half","body":"Below BD, form a rectangle of width 10 and height 5, divided into two squares of side 5. Two quarter-circle cutouts lie outside the shaded figure but inside this rectangle."},
    {"title":"Subtract the two cutouts","body":"Their combined area equals one semicircle of radius 5. Thus the lower part has area 50−25π/2."},
    {"title":"Combine the top and bottom","body":"The semicircular contributions cancel exactly, leaving area 50.","equation":"25π/2 + (50 − 25π/2) = 50"},
  ],
  "amc8-2000-20": [
    {"title":"Determine the pennies","body":"Only pennies contribute a remainder modulo 5. The total 102 cents leaves remainder 2, and at least one nickel, dime and quarter means at most six pennies. Thus there are exactly two pennies."},
    {"title":"Use the rest of the coins","body":"Seven remaining coins total 100 cents. Let n,d,q be the other coin counts. Then n+d+q=7 and n+2d+5q=20 after dividing values by 5. Subtraction gives d+4q=13."},
    {"title":"Check all positive integer possibilities","body":"For q=1, d=9 is too many; q=2 gives d=5 and no nickels; q=3 gives d=1 and n=3, which works. Larger q make d negative. Exactly one dime is required."},
  ],
  "amc8-2001-22": [
    {"title":"Start at 100","body":"Twenty correct answers give 100 points."},
    {"title":"Account for any lost answer","body":"Replacing a correct answer with an unanswered question loses 4 points, or with an incorrect answer loses 5 points."},
    {"title":"Rule out 97","body":"To earn 97, the loss would be only 3, which is impossible."},
    {"title":"Check the other choices","body":"18 correct and 0, 1 or 2 unanswered produce 90, 91 or 92 points. 19 correct and one incorrect produce 95 points. Thus 97 is the only impossible score."},
  ],
  "amc8-2001-23": [
    {"title":"Scale the triangle","body":"Take each side of RST to have length 2, so adjacent points on a side are 1 unit apart. A vertex and the opposite midpoint are √3 apart by the altitude of an equilateral triangle."},
    {"title":"Classify triples with two outer vertices","body":"With no outer vertices, XYZ has sides 1,1,1. With three outer vertices, RST has sides 2,2,2. With two outer vertices, their midpoint is collinear; either of the other two midpoints gives sides 1,√3,2."},
    {"title":"Classify triples with one outer vertex","body":"Its two adjacent midpoints form an equilateral triangle with side 1. An adjacent midpoint and the opposite midpoint give sides 1,1,√3. These exhaust the possibilities."},
    {"title":"Count the distinct side-length sets","body":"The four sets are (1,1,1), (1,1,√3), (1,√3,2), and (2,2,2). All four occur, and by side-side-side they give exactly four noncongruent triangles."},
  ],
  "amc8-2001-25": [
    {"title":"Bound the multiplier","body":"Every allowed number is at least 2457 and at most 7542. A multiplier greater than 3 would exceed 7542, so only 2 and 3 are possible."},
    {"title":"Check factor 2","body":"The even answer choices divided by 2 give 2862, 3627, and 3771, none of which use exactly digits 2, 4, 5, 7."},
    {"title":"Check factor 3","body":"The five choices divided by 3 give 1908, 2415, 2418, 2475, 2514. Only 2475 uses the four required digits."},
    {"title":"Verify","body":"7425 = 3 × 2475, so the answer is 7425."},
  ],
  "amc8-2002-01": [
    {"title":"Find the upper bound","body":"Each line meets a circle in at most two points. Two distinct lines meet each other in at most one point, so the total cannot exceed 2+2+1=5."},
    {"title":"Achieve all five intersections","body":"Choose two lines crossing inside the circle, for example two perpendicular diameters. Each crosses the circumference at two distinct points, and the lines cross at the center, a fifth distinct point."},
  ],
  "amc8-2002-15": [
    {"title":"Divide A and B horizontally","body":"A consists of a 1-by-2 rectangle above a trapezoid one unit high with bases 2 and 4, for area 2+3=5. B consists of a 4-by-1 rectangle and two half-unit triangles, for area 4+1=5."},
    {"title":"Divide C and D vertically","body":"C has a width-one strip between two parallel diagonal edges of height 3, and a width-two strip between two rising parallel edges of vertical separation 1, giving 3+2=5. D's three width-one strips are a rectangle of area 1 and trapezoids of areas (2+1)/2 and (1+3)/2, totaling 4.5."},
    {"title":"Divide E vertically","body":"E has a left triangle of area 1/2, a middle width-one trapezoid with vertical sides 4 and 3, and a right width-one trapezoid with vertical sides 1 and 2.","equation":"1/2 + (4+3)/2 + (1+2)/2 = 5.5"},
    {"title":"Compare all five","body":"E has area 5.5 square units, greater than the other polygons."},
  ],
  "amc8-2002-22": [
    {"title":"Start with six separate cubes","body":"Each cube has six square-inch faces, so before assembling them the total area is 36."},
    {"title":"Count face-to-face joins","body":"The central stack of three cubes has two joins. The cube on the right touches its middle cube, adding one. The two other bottom-layer cubes connect to each other and the base cube, adding two more. Exactly five joins hide two square-inch faces each."},
    {"title":"Subtract the hidden faces","body":"The exposed area, including bottom faces, is 36−2×5=26 square inches."},
  ],
  "amc8-2002-23": [
    {"title":"Find a complete repeating region","body":"Use a six-by-six square block centered on one four-pointed dark shape, whose tips touch the midpoints of all four block edges. The surrounding pattern repeats in these blocks."},
    {"title":"Find the shaded area","body":"Each horizontal or vertical arm consists of a 4-by-2 rectangle and two triangles of base 2 and height 1, so one arm covers 8+1+1=10 tile areas."},
    {"title":"Correct the overlap","body":"The arms share the central 2-by-2 square, counted twice. The shaded area is 10+10−4=16."},
    {"title":"Compute the fraction","body":"The four three-by-three quadrants of this block are mirror images and each has dark area 16/4=4 out of 9. The repeated pattern and the matching corners allow the entire floor to be partitioned into such quadrants, giving 4/9."},
  ],
  "amc8-2003-13": [
    {"title":"Relate red faces to neighboring cubes","body":"Each cube has six faces. Exactly four are painted precisely when two faces touch other cubes."},
    {"title":"Count the bottom layer","body":"The base is a four-by-three rectangular ring with the two interior cells empty. Its ten cubes each touch exactly two neighbors in that ring."},
    {"title":"Distinguish the corners","body":"Four corner cubes each also touch the cube stacked above, giving three touching faces. The other six base cubes have no cube above and keep only two touching faces."},
    {"title":"Check the upper cubes","body":"Each of the four upper cubes touches only the cube directly below and therefore has five painted faces. The six noncorner bottom cubes are the only cubes with four painted faces."},
  ],
  "amc8-2003-15": [
    {"title":"Show that three cubes cannot work","body":"Both silhouettes have two occupied bottom positions, so if there are only three cubes, exactly two must lie on the bottom and one on top."},
    {"title":"The bottom cubes must occupy diagonal positions","body":"The two bottom cubes must have different front-view columns and different side-view columns to cover both bottom positions in each silhouette. Thus they cannot share a face. The top cube touches at most one, leaving the other bottom cube isolated."},
    {"title":"Build a valid four-cube figure","body":"Make an L of three bottom cubes: one at the intersection of the left front-view column and right side-view column, another in the other front-view column, and the third in the other side-view column, both next to the first."},
    {"title":"Place the fourth cube","body":"Stack the fourth cube directly above the first. This completes both upper silhouettes and every cube shares a face with another, so the minimum is four."},
  ],
  "amc8-2003-22": [
    {"title":"Find the shaded area of A","body":"Subtract the area of a radius-one circle from the area of the side-two square.","equation":"4 − π"},
    {"title":"Find the shaded area of B","body":"Four radius-one-half circles have total area 4π(1/2)²=π, giving the same shaded area as A.","equation":"4 − π"},
    {"title":"Find the shaded area of C","body":"The inscribed square has diagonal 2, so its area is half the product of its two diagonals, or 2. Subtract this from the radius-one circle.","equation":"π − 2"},
    {"title":"Compare","body":"The shaded area in C exceeds that of A or B by 2π−6, which is positive because π>3. Figure C is largest."},
  ],
  "amc8-2003-23": [
    {"title":"Track the cat","body":"The cat cycles through top left, top right, bottom right and bottom left. Since 247=4×61+3, the cat is in its stage-3 square, bottom right."},
    {"title":"Track the mouse","body":"The mouse cycles through eight exterior edges. Stages 1 through 5 occupy the right half of the bottom edge, lower right side, upper right side, right half of the top edge, and left half of the top edge. Stage 6 is the upper-left vertical edge and stage 7 the lower-left vertical edge."},
    {"title":"Identify the picture","body":"Since 247=8×30+7, the mouse is at stage 7, on the lower half of the left edge. The bottom-right cat and that mouse position appear in A."},
  ],
  "amc8-2004-13": [
    {"title":"Why Bill cannot be oldest","body":"If Bill is oldest, both statements I and II are true. This contradicts exactly one true statement."},
    {"title":"Why Amy must be oldest","body":"If Amy is not oldest, Bill or Celine is oldest. In the first case I is true as well as II. In the second case Celine is not youngest, so III is also true. Either case is impossible."},
    {"title":"Determine the remaining order","body":"Amy is oldest, making I and II false. Statement III must therefore be true, so Celine is second and Bill is youngest."},
  ],
  "amc8-2004-14": [
    {"title":"Read the vertices","body":"Use the upper-left dot as the origin with y increasing downward. The ordered vertices are (0,5), (3,6), (10,0), and (4,10)."},
    {"title":"Count the boundary points","body":"The four vertices and the midpoint (7,5) on the long right slanted edge are the only boundary lattice points, for B=5."},
    {"title":"Count the interior points","body":"The nine interior grid rows from top to bottom contain 1, 1, 2, 2, 2, 5, 4, 3, and 1 interior dots, giving I=21."},
    {"title":"Apply Pick's theorem","body":"For a lattice polygon, area is the number of interior dots plus half the boundary dots minus 1.","equation":"21 + 5/2 − 1 = 22½"},
  ],
  "amc8-2004-15": [
    {"title":"Count the existing tiles","body":"There is one dark center tile, six bright tiles around it and twelve dark tiles in the next ring."},
    {"title":"Count the new outer ring","body":"The new border is a hexagonal ring with four tiles along each of its six sides, counting the corner tiles on both adjacent sides. There are six repeated corner counts.","equation":"6 × 4 − 6 = 18"},
    {"title":"Compare the final totals","body":"There are 6+18=24 bright tiles and 13 dark tiles. The difference is 24−13=11."},
  ],
  "amc8-2004-17": [
    {"title":"List the possible group sizes","body":"Each friend gets at least one pencil. The positive triples adding to six, ignoring order, are (4,1,1), (3,2,1), and (2,2,2)."},
    {"title":"Assign the amounts to the friends","body":"For (4,1,1), choose the friend receiving four: 3 ways. For (3,2,1), the three amounts are different, so 3×2×1=6 ways. For (2,2,2), there is only one way."},
    {"title":"Add the disjoint cases","body":"The total is 3+6+1=10 ways."},
  ],
  "amc8-2005-03": [
    {"title":"Identify the line of symmetry","body":"BD runs from the upper-right corner to the lower-left. Number the rows and columns 1 to 4 from the top left; cells on BD satisfy row+column=5."},
    {"title":"Pair the reflected cells","body":"Reflecting cell (r,c) across BD gives cell (5−c,5−r). The black cell (1,4) is on BD and already matches itself."},
    {"title":"Check the other black cells","body":"The other black cells (1,1), (1,3), (3,4), and (4,2) reflect to the currently white cells (4,4), (2,4), (1,2), and (3,1), respectively."},
    {"title":"Prove the minimum","body":"All four partners must be black, and adding exactly those four makes the grid symmetric. Thus the minimum is 4."},
  ],
  "amc8-2005-05": [
    {"title":"Find a five-pack purchase","body":"Three 24-packs, one 12-pack, and one 6-pack contain exactly 3·24+12+6=90 cans."},
    {"title":"Rule out fewer than four","body":"Even three of the largest packs contain only 72 cans, so at least four packs would be required."},
    {"title":"Rule out exactly four","body":"Four 24-packs contain 96 cans. Replacing any one with a 12- or 6-pack reduces the total by at least 12, leaving at most 84 cans. Thus four packs cannot give exactly 90."},
    {"title":"Conclude the minimum","body":"Five packs work and no purchase using four or fewer can work, so the minimum is 5."},
  ],
  "amc8-2005-23": [
    {"title":"Find the radius","body":"The semicircle has area 2π, so πr²/2=2π. Therefore r=2."},
    {"title":"Relate the tangent distances","body":"Take C as the origin and the legs as the positive coordinate axes. Since the semicircle is tangent to both legs, its center O has coordinates (2,2)."},
    {"title":"Find the equal legs","body":"If each leg has length s, the hypotenuse runs from (s,0) to (0,s), so each point on it satisfies x+y=s. O is on that line, giving s=2+2=4."},
    {"title":"Calculate the area","body":"The triangle has perpendicular legs 4 and 4, so its area is (1/2)·4·4=8."},
  ],
  "amc8-2005-24": [
    {"title":"Reverse the operations","body":"From a target integer n, reverse +1 by subtracting 1 and reverse ×2 by halving when n is even. For odd n>1, subtracting 1 is the only allowable reverse move."},
    {"title":"Prove when halving is optimal","body":"For an even n, if a route waits until after k subtractions to make its first halving, k must be even. Halving immediately and then subtracting k/2 times reaches the same number using no more moves. If it never halves, subtracting n−1 times is no faster than halving and subtracting n/2−1 times. Thus an optimal route can always halve at an even n."},
    {"title":"Count the optimal route","body":"Apply those rules: 200 → 100 → 50 → 25 → 24 → 12 → 6 → 3 → 2 → 1. There are 9 arrows; reversing them gives a valid forward sequence using the minimum 9 keystrokes."},
  ],
  "amc8-2006-01": [
    {"title":"Add the first two purchases","body":"The first two prices total $1.98+$5.04=$7.02."},
    {"title":"Add the third purchase","body":"Add $9.89 to $7.02 to get $16.91."},
    {"title":"Round the exact sum","body":"$16.91 is closer to $17 than $16."},
    {"title":"Answer","body":"To the nearest dollar, her total was $17."},
  ],
  "amc8-2006-22": [
    {"title":"Express the top number","body":"Let the bottom row be a,b,c. The next row is a+b and b+c, so the top is a+2b+c."},
    {"title":"Minimize","body":"Every coefficient is positive; any chosen digits outside the smallest three can be replaced by a smaller unused digit to reduce the sum. Among 1,2,3 put the smallest, 1, in the double-counted middle slot. The minimum is 2+2·1+3=7."},
    {"title":"Maximize","body":"Likewise, use the largest three digits, 7,8,9, with the largest, 9, in the middle. The maximum is 7+2·9+8=33."},
    {"title":"Find the difference","body":"The requested difference is 33−7=26."},
  ],
  "amc8-2007-08": [
    {"title":"Identify the rectangle","body":"The parallel sides AB and DC are horizontal, and AD and BE are perpendicular to them. Thus ABED is a rectangle."},
    {"title":"Use the given lengths","body":"AB = AD = 3, so the rectangle is a 3-by-3 square. Its opposite sides give DE = BE = 3."},
    {"title":"Find the remaining base","body":"Subtract DE from the bottom length DC = 6. This gives EC = 3."},
    {"title":"Identify the right angle","body":"BE is perpendicular to EC, so the right triangle BEC has legs BE and EC."},
    {"title":"Use the triangle area formula","body":"A right triangle occupies half the rectangle with those leg lengths.","equation":"\\frac12(3)(3)"},
    {"title":"Compute the area","body":"The area is 4.5 square units."},
  ],
  "amc8-2007-15": [
    {"title":"Rule out choice A","body":"Because a > 0 and c > b, adding a to c gives a + c > c > b. Therefore a + c < b cannot hold."},
    {"title":"Check the other inequalities","body":"For a=1/4, b=1, c=2, we have 0<a<b<c, and all of a·b<c, a+b<c, and a·c<b are true, so choices B, C, and D are possible."},
    {"title":"Check the ratio","body":"For a=1/2, b=1, c=2, the order is valid and b/c=a. Thus E is also possible. Only A is impossible."},
  ],
  "amc8-2007-22": [
    {"title":"Locate the lemming","body":"Set the starting corner at (0,0) and opposite corner at (10,10). It travels 6.2/√2 units in each coordinate, then turns right and moves another 2/√2 units in x and −2/√2 in y. Thus its new coordinates are (8.2/√2,4.2/√2), both between 0 and 10."},
    {"title":"Pair the horizontal distances","body":"For x between 0 and 10, the distances to the left and right sides are x and 10−x. Their sum is 10."},
    {"title":"Pair the vertical distances","body":"Similarly, the distances to the bottom and top sides are y and 10−y, summing to 10."},
    {"title":"Average the four distances","body":"All four distances sum to 20 meters, so the average is 20/4=5 meters."},
  ],
  "amc8-2008-14": [
    {"title":"Fix A positions","body":"A is already in row 1, column 1. The next two As can occupy (row2,col2),(row3,col3) or (row2,col3),(row3,col2): exactly two patterns."},
    {"title":"Count B possibilities","body":"For each A placement, relabel columns 2 and 3 if necessary so the As lie on the main diagonal. Each row's B must be off the diagonal, and the B columns must be distinct. If the first B goes in column 2, the next Bs are forced into columns 3 and 1; if it goes in column 3, the reverse cycle is forced. There are exactly two arrangements."},
    {"title":"Fill C","body":"Once A and B are set, C fills the only remaining cell in every row and column. Thus 2×2=4."},
  ],
  "amc8-2008-17": [
    {"title":"Use the perimeter","body":"The two side lengths sum to 25."},
    {"title":"Find area as a function","body":"Take the smaller side x=1,…,12. Area is x(25−x)."},
    {"title":"Find extrema","body":"Consecutive areas differ by (x+1)(24−x)−x(25−x)=24−2x>0 for x<12, so minimum occurs at x=1 and maximum at x=12."},
    {"title":"Compare","body":"156−24=132."},
  ],
  "amc8-2008-21": [
    {"title":"Read dimensions","body":"Diameter is 8 cm, radius 4 cm, length 6 cm."},
    {"title":"Find the cylinder volume","body":"π×4²×6=96π."},
    {"title":"Use symmetry","body":"The indicated sloping cut plane goes through the cylinder center (it reaches opposite sides at opposite ends). Reflecting every point through that center preserves the cylinder and interchanges the two cut pieces, so they have equal volumes."},
    {"title":"Compute","body":"48π≈150.8, closest to 151."},
  ],
  "amc8-2008-23": [
    {"title":"Choose a square size","body":"Let side length be 6. AF=CD=4 and FE=DE=2."},
    {"title":"Subtract surrounding triangles","body":"ABF has legs 6 and 4, area 12; BCD has legs 6 and 4, area 12; EFD has legs 2 and 2, area 2."},
    {"title":"Find the ratio","body":"BFD area 36−12−12−2=10, so 10/36=5/18."},
  ],
  "amc8-2008-24": [
    {"title":"Count all outcomes","body":"Ten tiles and six die faces give 60 equally likely outcomes."},
    {"title":"Match squarefree factors","body":"A product is a square when every prime exponent is even; after removing pairs, tile and die must have identical remaining factors."},
    {"title":"List matching tiles","body":"Die 1: tiles 1,4,9; die 2: 2,8; die 3: 3; die 4: 1,4,9; die 5: 5; die 6: 6. Counts total 11."},
    {"title":"Compute probability","body":"11/60."},
  ],
  "amc8-2009-04": [
    {"title":"Look at the pieces","body":"The pieces are straight bars of lengths 1, 2, 3, 4, and 5 unit squares."},
    {"title":"Test the longest bar","body":"A 5-square bar must fit in a straight row or column."},
    {"title":"Inspect B","body":"Figure B has no straight row or column containing five squares."},
    {"title":"Use the given condition","body":"The problem states exactly four of the five shapes can be formed. Since B has no run of five cells to hold the longest bar, it must be the unique impossible figure."},
    {"title":"Conclude","body":"Figure B cannot be formed."},
  ],
  "amc8-2009-08": [
    {"title":"Use arbitrary sides","body":"Call the original length L and width W."},
    {"title":"Increase the length","body":"The new length is 1.1L."},
    {"title":"Decrease the width","body":"The new width is 0.9W."},
    {"title":"Multiply","body":"The new area is 1.1L×0.9W=0.99LW."},
    {"title":"Compare","body":"Divide by original area LW to obtain 0.99, or 99%."},
  ],
  "amc8-2009-11": [
    {"title":"Convert to cents","body":"The totals are 143 cents and 195 cents."},
    {"title":"Factor both totals","body":"143=11×13 and 195=3×5×13."},
    {"title":"Find the pencil price","body":"The only common divisors of 143 and 195 are 1 and 13. At 1¢, 195 sixth graders would have bought pencils, exceeding 30. Therefore the price is 13¢."},
    {"title":"Count each group","body":"143/13=11 seventh graders and 195/13=15 sixth graders."},
    {"title":"Find the difference","body":"15−11=4."},
  ],
  "amc8-2009-16": [
    {"title":"Find every digit group","body":"Sort the digits a≤b≤c. Since a³≤24, a is 1 or 2. For a=1, bc=24 permits (3,8),(4,6). For a=2, bc=12 permits (2,6),(3,4). The other factor pairs either use a digit above 9 or violate the sorting."},
    {"title":"Count arrangements","body":"The three distinct-digit groups give 6 arrangements each; the repeated-2 group gives 3."},
    {"title":"Add","body":"6+6+3+6=21."},
  ],
  "amc8-2009-18": [
    {"title":"Read the rule","body":"White tiles occur precisely where both row and column numbers are odd."},
    {"title":"Count white rows and columns","body":"The 7 by 7 picture has four such rows and four white columns. A 15 by 15 floor has eight odd row numbers and eight odd column numbers."},
    {"title":"Multiply","body":"There are 8×8=64 white tiles."},
  ],
  "amc8-2009-20": [
    {"title":"Classify by horizontal side","body":"Any nondegenerate triangle has two vertices on one row and one on the other. Reflect as needed. For base of 1 column interval the apex is aligned with an endpoint or outside by 1 or 2 intervals (3 classes). For base of 2 intervals it is between endpoints, aligned with an endpoint, or outside by 1 interval (3 classes). For base of 3 it is aligned with an endpoint or inside (2 classes)."},
    {"title":"Check that the eight types differ","body":"Normalize column spacing to 1 and let t>0 be squared row separation. Squared-side triples are {1,t,t+1}, {1,t+1,t+4}, {1,t+4,t+9}, {4,t+1,t+1}, {4,t,t+4}, {4,t+1,t+9}, {9,t,t+9}, {9,t+1,t+4}. Their sums are 2t plus 2,6,14,6,8,14,18,14. In the two sum-6 triples, greatest entries differ. In the three sum-14 triples, the last has smaller greatest entry; the other two have different smallest entries. Thus all are non-congruent."},
    {"title":"Add","body":"3+3+2=8."},
  ],
  "amc8-2009-25": [
    {"title":"Cut and reassemble","body":"The slab heights are A=1/2, B=1/3, C=1/17, D=11/102 foot. Place them end to end in order C,B,A,D."},
    {"title":"Top and bottom areas","body":"The four top faces and four bottom faces have area 8 in all."},
    {"title":"Two long side views","body":"Each long side consists of four rectangles of width 1 with heights summing to 1. Together these add 2."},
    {"title":"Front and back views","body":"From C toward D, exposed end heights are C, B−C, and A−B, totaling A=1/2. From D toward C, the heights D and A−D also total 1/2. Each face is 1 foot wide. Total 8+2+1=11."},
  ],
  "amc8-2010-07": [
    {"title":"Make four cents","body":"At least four pennies are necessary to pay 4¢. No other denomination is small enough."},
    {"title":"Cover 5 and 24 cents","body":"At least seven coins below a quarter are necessary. If there were at most six, with exactly four pennies the other two must be dimes even to reach 24¢; that purse cannot make 5¢. With five or more pennies, at most one other coin remains and the value is below 24¢."},
    {"title":"Rule out nine coins","body":"With nine coins or fewer, at most two are quarters. Four pennies and at most three other small coins plus two quarters have total value at most 4+30+50=84¢. That cannot pay 99¢."},
    {"title":"Build a purse","body":"Four pennies and one nickel cover every amount 0–9¢. Adding two dimes covers 0–29¢."},
    {"title":"Add three quarters","body":"Choosing zero, one, two or three quarters adds 0,25,50,75 cents to that interval. These intervals overlap and reach 104¢."},
    {"title":"Minimum","body":"Ten coins suffice and nine cannot, so the minimum is 10."},
  ],
  "amc8-2010-20": [
    {"title":"Use a common multiple","body":"The headcount is 20k for a positive integer k, because both 2/5 and 3/4 of it are whole numbers."},
    {"title":"Find the unavoidable overlap","body":"There are 8k glove-wearers and 15k hat-wearers. Their total is 23k but only 20k people exist, so at least 3k wear both."},
    {"title":"Achieve the minimum","body":"Take k=1. Give gloves to the 5 hatless people and 3 of the 15 hat-wearers. This yields exactly 3 and no smaller total is possible."},
  ],
  "amc8-2011-09": [
    {"title":"Read the graph's endpoint","body":"Carmen starts at 0 miles when time is 0, and finishes at 35 miles after 7 hours. The distance keeps increasing."},
    {"title":"Use total distance and total time","body":"The slopes of individual sections give different speeds, but the average for the complete ride is the total distance divided by the total elapsed time."},
    {"title":"Calculate the average","body":"Dividing 35 miles by 7 hours gives 5 miles per hour.","equation":"35÷7=5"},
  ],
  "amc8-2011-10": [
    {"title":"Set aside the tip","body":"Of the $10 total, $2 goes to the tip, so the fare itself can be at most $8."},
    {"title":"Account for the first half-mile","body":"The first half-mile costs $2.40. Subtract that from the fare budget.","equation":"8−2.40=5.60"},
    {"title":"Count additional tenths of a mile","body":"Each additional tenth costs $0.20, so the remaining money buys 28 additional tenths of a mile.","equation":"5.60÷0.20=28"},
    {"title":"Find total distance","body":"Add the first 0.5 mile, already paid for by the base fare, to the extra 2.8 miles.","equation":"0.5+28×0.1=3.3"},
  ],
  "amc8-2011-19": [
    {"title":"Label all horizontal and vertical lines","body":"Number the six horizontal line levels 1–6 from top to bottom, and the six vertical line positions 1–6 from left to right. A rectangle is fixed by choosing its top and bottom levels and the two vertical sides that fully connect them."},
    {"title":"Count rectangles whose top is level 1 or 2","body":"For top level 1, only bottom 4 works, with verticals (2,6). For top level 2, bottom levels 4 and 6 each work with verticals (3,5). This gives 1+2 rectangles."},
    {"title":"Count rectangles whose top is level 3","body":"For bottom level 4, verticals (2,3), (2,4), or (3,4) give three rectangles. For bottom 5, verticals (1,3), (1,4), or (3,4) give another three. Bottom 6 cannot be joined by two valid vertical sides."},
    {"title":"Finish the remaining top levels","body":"With top level 4, bottom 5 works using verticals (3,4), and bottom 6 works using (3,5). No rectangle starts at top level 5 or 6."},
    {"title":"Add the counts","body":"Every rectangle has one unique top level, so there are no overlaps between counting groups.","equation":"1+2+6+2=11"},
  ],
  "amc8-2011-21": [
    {"title":"Use the lower guesses","body":"Five of the ten guesses must be strictly below the age. The fifth smallest guess is 36, so the age must be greater than 36."},
    {"title":"Find all off-by-one pairs in that range","body":"Two guesses one year from the true age must be two apart, one below and one above. For ages above 36, the possible pairs are 36 and 38 (age 37), and 47 and 49 (age 48)."},
    {"title":"Apply primality","body":"48 is even and greater than 2, so it is composite. 37 is not divisible by 2, 3 or 5, the only primes at most √37, so it is prime. Norb is 37."},
  ],
  "amc8-2012-05": [
    {"title":"Trace upward","body":"Start at the upper-left corner of the left arm and follow the boundary clockwise. The upward edges are 1, 1, X, 2, and 1.","equation":"1+1+X+2+1=5+X"},
    {"title":"Trace downward","body":"The downward edges are 1, 2, 1, and 6.","equation":"1+2+1+6=10"},
    {"title":"Balance the vertical distances","body":"Because the path is closed, the total upward distance equals the total downward distance. Thus 5+X=10 and X=5."},
  ],
  "amc8-2012-11": [
    {"title":"Identify the only possible unique mode","body":"Six is the only number already repeated. Choosing x equal to 3, 4, 5 or 7 would create a tie with 6; a unique new mode cannot occur with just one extra number. The unique mode must therefore be 6."},
    {"title":"Match the mean to the mode","body":"Seven numbers whose mean is 6 must sum to 42. The six known numbers sum to 31.","equation":"7×6−31=11"},
    {"title":"Check the median","body":"With x=11 the ordered list is 3,4,5,6,6,7,11. Its fourth number is 6, its unique mode is 6 and its mean is 6, as needed."},
  ],
  "amc8-2012-16": [
    {"title":"Maximize the contribution of place values","body":"The total is the weighted sum of all ten digits, weighted by their place values. Whenever a smaller digit is assigned a higher place than a larger digit, swapping them increases the sum by their difference times the difference in place values."},
    {"title":"Group digits by position","body":"A maximum therefore uses 9 and 8 at the ten-thousands positions, 7 and 6 at the thousands, 5 and 4 at the hundreds, 3 and 2 at the tens, and 1 and 0 at the ones. Both leading digits are nonzero."},
    {"title":"Check the options","body":"Only 87431 picks one member of each pair in the required order. Its partner uses the remaining digits in matching positions.","equation":"87431+96520=183951"},
  ],
  "amc8-2012-18": [
    {"title":"Find the two smallest allowable primes","body":"The smallest primes at least 50 are 53 and 59. The number must be composite, so it has at least two prime factors counted with multiplicity."},
    {"title":"Rule out smaller products","body":"If there are exactly two prime factors, they must be different to avoid a square. Their least possible product is 53×59=3127. If there are three or more factors, the number is at least 53³, which is larger than 3127."},
    {"title":"Verify the minimum","body":"The number 3127 is the product of two different primes, neither less than 50, so it satisfies every condition.","equation":"53×59=3127"},
  ],
  "amc8-2012-22": [
    {"title":"Bound the median","body":"The median is the fifth value of nine distinct integers. With all three added numbers smaller than 2, the fifth value is 3; with all three greater than 14, it is 9. Changing their placements cannot push the median outside these bounds."},
    {"title":"Show each known value can be the median","body":"For a candidate already present, 3,4,6,9, the number of fixed entries below it is respectively 1,2,3,4. Choose respectively 3,2,1,0 of the three new entries below it, choosing the rest above. There are then exactly four entries below it and four above."},
    {"title":"Show each missing value can be the median","body":"Insert 5,7 or 8 as a new entry. For 5 there are three fixed numbers below it; add one other number below and one above. For 7 or 8 there are four fixed numbers below it, so put the remaining two entries above. In all cases the added entries can be distinct."},
    {"title":"Count all possible values","body":"Each integer from 3 through 9 is achievable, and none outside that interval is possible.","equation":"9−3+1=7"},
  ],
  "amc8-2012-25": [
    {"title":"Find the side lengths","body":"The large square has area 5, so its side length a+b is √5. The small square has area 4, so every side is 2."},
    {"title":"Use a corner right triangle","body":"At a corner adjacent to the marked vertex, the small square's side forms the hypotenuse of a right triangle. Its two perpendicular legs have lengths a and b: the rotated square's successive sides make identical quarter-turns, so the short and long segments alternate around the larger square.","equation":"a²+b²=4"},
    {"title":"Subtract the square equations","body":"Expand the square of the larger square's side and subtract the smaller square's side squared.","equation":"(a+b)²−(a²+b²)=5−4=1"},
    {"title":"Solve for the product","body":"The expression on the left equals 2ab, so ab=1/2."},
  ],
  "amc8-2013-19": [
    {"title":"Identify what each girl knows","body":"Each knows her own score; Hannah has shown her score to both, while Bridget and Cassie have not shown theirs."},
    {"title":"Use Cassie's statement","body":"For Cassie to know she did not score lowest, she must know someone scored below her. Hannah is the only other score she has seen, so Cassie scored above Hannah."},
    {"title":"Use Bridget's statement","body":"Similarly, Bridget can rule out being highest only because she sees that Hannah's score exceeds her own. The order is Cassie, Hannah, Bridget."},
  ],
  "amc8-2013-20": [
    {"title":"Locate the center","body":"Both upper corners of the rectangle lie on the semicircle, so they are the same distance from its center. The center is on the diameter and also on the perpendicular bisector of the upper side, hence at the midpoint of the rectangle's lower side."},
    {"title":"Find the radius","body":"From that midpoint to an upper corner, the horizontal and vertical displacements are each 1. Thus the radius squared is 1²+1²=2."},
    {"title":"Calculate the area","body":"The semicircle's area is half the full circle's area.","equation":"(1/2)πr²=(1/2)π(2)=π"},
  ],
  "amc8-2013-24": [
    {"title":"Choose a convenient scale","body":"Let each square have side length 1. Then the combined area of the three squares is 3."},
    {"title":"Trace diagonal AJ","body":"Let K be where AJ intersects the horizontal line through C and D. J is 2 units below A and 1.5 units to its right. Since K is one unit below A, the midpoint of the vertical travel, K is 0.75 units to the right of D.","equation":"DK=1.5/2=3/4"},
    {"title":"Compare the triangles","body":"The unshaded triangle ADK has perpendicular legs 1 and 3/4. Since DI=1.5, KI=1.5−0.75=0.75; the shaded triangle KIJ has the same perpendicular legs and exactly the same area."},
    {"title":"Find the total shaded area","body":"Remove ADK from unit square ABCD and add the equal-area triangle KIJ. The result is exactly 1 square unit, so the fraction is 1/3."},
  ],
  "amc8-2013-25": [
    {"title":"Find the radius of the ball","body":"Its diameter is 4 inches, so its center stays 2 inches from the point of contact with the track."},
    {"title":"Adjust the three path radii","body":"On the concave-up troughs the ball lies inside the corresponding circles, so the path radii are 100−2 and 80−2. On the middle hump the ball lies outside the circle, so the path radius is 60+2."},
    {"title":"Add the semicircular paths","body":"At each join the track tangents are vertical and the center's offset is the same on both adjoining arcs, so there is no extra connecting segment. The center travels three semicircle lengths.","equation":"π(98+62+78)=238π"},
  ],
  "amc8-2014-02": [
    {"title":"Bound the fewest coins","body":"No single available coin is worth 35 cents. A quarter and a dime together pay exactly 35 cents, so the minimum is two coins."},
    {"title":"Bound the most coins","body":"Every coin is worth at least 5 cents; seven nickels cost exactly 35 cents, and eight coins would cost at least 40 cents. The maximum is seven coins."},
    {"title":"Subtract the extremes","body":"The difference between the maximum and minimum is 5.","equation":"7−2=5"},
  ],
  "amc8-2014-20": [
    {"title":"Calculate the rectangle area","body":"The rectangle has side lengths 3 and 5.","equation":"3×5=15"},
    {"title":"Divide the circles into sectors","body":"Each circle center is at a rectangle corner and each radius fits along both neighboring sides. Thus one quarter of each circle lies inside the rectangle."},
    {"title":"Check the sectors do not overlap","body":"The distances AB=3=1+2 and BC=5=2+3 show the adjacent circles touch externally. Also AC=√(3²+5²)=√34>1+3, so the nonadjacent circles do not overlap either."},
    {"title":"Subtract sector areas","body":"Their total inside area is π(1²+2²+3²)/4=7π/2. The remaining area is 15−7π/2≈4.00, closest to 4.0.","equation":"15−7π/2≈4.0"},
  ],
  "amc8-2014-21": [
    {"title":"Use the first digit sum","body":"For divisibility by 3, the digit sum 19+A+B must be divisible by 3, which means A+B leaves remainder 2."},
    {"title":"Use the second digit sum","body":"The second digit sum is 15+A+B+C. Since A+B leaves remainder 2, we need C to leave remainder 1 when divided by 3."},
    {"title":"Check possibility as well as necessity","body":"Among the answer choices only 1 leaves remainder 1. It is possible, for instance with A=0, B=2, which gives digit sums 21 and 18. Hence C can equal 1."},
  ],
  "amc8-2014-23": [
    {"title":"Use the order of dates","body":"Write a, b, c for Ashley's, Bethany's, and Caitlin's numbers. Their statements imply a+c < b+c < a+b. Therefore a<b and c<a, so c<a<b. In particular the three primes are distinct."},
    {"title":"Bound the largest two primes","body":"Every date is at most 31, so a+b≤31. The middle prime a must be at least 13, because the smallest two-digit prime is 11. If b were 19 or larger, then a+b≥32, impossible."},
    {"title":"Identify the roster","body":"The only three distinct two-digit primes less than 19 are 11, 13 and 17. In their forced order c=11, a=13, b=17, the dates are 24, 28 and 30, as required. Caitlin wears 11."},
  ],
  "amc8-2014-24": [
    {"title":"Name the middle purchases","body":"Sort all 100 purchase counts from least to greatest. Let a be count number 50 and b count number 51. The median is (a+b)/2."},
    {"title":"Bound a","body":"If a≥4, positions 50 through 100 would each have at least 4 cans, and the first 49 would each have at least 1. That requires 49+51×4=253 cans, more than 252. Therefore a≤3."},
    {"title":"Bound b independently","body":"If b≥5, the final 50 customers would each buy at least 5 cans, and the first 50 would each buy at least 1. Their total would be at least 300, impossible. Thus b≤4, and the median is at most (3+4)/2=3.5."},
    {"title":"Achieve both bounds simultaneously","body":"Let 49 customers buy one can each, one customer buy three, and 50 customers buy four each. Their total is exactly 252; the middle counts are 3 and 4. Therefore 3.5 is the maximum.","equation":"49+3+50×4=252"},
  ],
  "amc8-2014-25": [
    {"title":"Read the repeated semicircles","body":"Each full semicircle runs from one centerline point to the next and touches the nearest side of the highway. Its radius is half the road width, 20 feet; its diameter is 40 feet."},
    {"title":"Find the arc-to-diameter ratio","body":"A semicircle of diameter d has arc length πd/2, so the path length is π/2 times the straight-line span."},
    {"title":"Apply the ratio to the entire mile","body":"The one-mile straight-line stretch is 5280 feet, or 132 diameters of 40 feet. The arc path is therefore π/2 miles.","equation":"132×20π=2640π ft=π/2 mi"},
    {"title":"Convert distance to time","body":"At five miles per hour, the total time equals distance divided by speed.","equation":"(π/2)/5=π/10 hours"},
  ],
  "amc8-2015-05": [
    {"title":"Compare the extreme scores","body":"The minimum drops from 42 to 40 while the maximum remains 73. The range therefore increases from 31 to 33.","equation":"73−42=31; 73−40=33"},
    {"title":"Check the other measures","body":"58 is still the most frequent score, and the new two middle scores are both 58, so mode and median remain 58. Since 40 is below the old average, adding it decreases the mean. The midpoint of the minimum and maximum decreases because the minimum dropped."},
    {"title":"Identify the only increase","body":"Only the range increases."},
  ],
  "amc8-2015-08": [
    {"title":"Apply the triangle inequality","body":"If x is the third side, then the triangle inequalities require 19−5<x<19+5.","equation":"14<x<24"},
    {"title":"Bound every possible perimeter","body":"The perimeter is 5+19+x=24+x. Since x<24, every perimeter is strictly less than 48."},
    {"title":"Check that 47 is too small","body":"We may choose x=23.5, which satisfies all the triangle inequalities. The corresponding perimeter is 47.5, greater than 47. Thus 48 is the smallest possible whole-number strict upper bound."},
  ],
  "amc8-2015-09": [
    {"title":"Find the first and last daily totals","body":"The sequence is odd numbers increasing by 2. On day 20 the total is 1+19×2=39."},
    {"title":"Pair from opposite ends","body":"Pair the first day with the last, the second with the next-to-last, and so on. Each pair sums to 40, such as 1+39 or 3+37. There are 10 pairs."},
    {"title":"Compute the total","body":"The twenty days together account for 10 pairs of 40 widgets.","equation":"10×40=400"},
  ],
  "amc8-2015-23": [
    {"title":"Find the target cup sums","body":"All the slips sum to 35. Dividing by five shows that the middle cup C must sum to 7; the required totals from A to E are 5,6,7,8,9."},
    {"title":"Use the given slips","body":"B already has a 3, so it has only 3 left to fill. E already has a 2, so it has 7 left to fill."},
    {"title":"Rule out impossible placements of 3.5","body":"Putting 3.5 in A leaves 1.5, too small for any slip. It cannot fit in B's remaining 3. C or E would each leave 3.5, impossible with the remaining slips: no second 3.5 exists and the smallest two slips sum to 4."},
    {"title":"Verify D works","body":"A gets 2.5+2.5; B gets 3+3; C gets 3+4; D gets 3.5+4.5; E gets 2+2+2+3. This uses all twelve slips and meets every given condition, so D is the answer."},
  ],
  "amc8-2015-25": [
    {"title":"Describe any orientation","body":"Let the fitted square have side s. By symmetry we can assume its lower edge rises at an angle θ between 0° and 45°. Let t be the sum of the horizontal and vertical projections of a unit-length side, so t=cos θ+sin θ and 1≤t≤√2. The horizontal and vertical spans of the rotated square are both st. To fit inside the original 5-inch square we need st≤5.","equation":"s≤5/t"},
    {"title":"Use the inner corners as a second bound","body":"The four cutout inner corners are (±1.5,±1.5) measured from the original center. In axes parallel to the tilted square's sides, they occupy the four quadrants, with each coordinate at most 1.5t in magnitude. Suppose s>3t. Since its bounding box has width st, the fitted square's center lies within (5−st)/2<1 of the original center in each original coordinate (using t≥1). In its own tilted axes, its center therefore has coordinates of magnitude less than t. Choose the inner corner in the same quadrant as this center. Both coordinate differences are then at most 1.5t<s/2, placing that corner strictly inside the fitted square, which would overlap a deleted corner. This is impossible.","equation":"s≤3t"},
    {"title":"Combine the bounds","body":"Multiplying the two positive bounds s≤5/t and s≤3t gives s²≤15. This holds for translated as well as centered squares."},
    {"title":"Construct a square attaining the bound","body":"Choose a centered tilted square with t=√(5/3), a value between 1 and √2, and s=√15. Its horizontal and vertical spans are 5, and each cutout inner corner lies on one of its sides. The whole removed corner stays on the outside of that side, so the square fits in the remaining region. Thus 15 square inches is achievable and maximal.","equation":"s²=15"},
  ],
  "amc8-2016-05": [
    {"title":"Find numbers ending in 3","body":"The remainder upon division by 10 is the units digit. Write N=10a+3, with a an integer from 1 to 9."},
    {"title":"Use the digit sum modulo 9","body":"Since 10 leaves remainder 1 upon division by 9, N leaves the same remainder as a+3. This digit sum is between 4 and 12; the only such value leaving remainder 1 is 10. Thus a=7 and N=73.","equation":"a+3=10 ⇒ a=7"},
    {"title":"Divide by 11","body":"73 is 7 more than 66, a multiple of 11.","equation":"73−6×11=7"},
  ],
  "amc8-2016-20": [
    {"title":"Identify the necessary factors","body":"Because b divides both 12 and 15, b divides their greatest common divisor 3. In particular b cannot contribute a factor of 4 or 5."},
    {"title":"Force 4 and 5 into a and c","body":"For lcm(a,b)=12=4×3, the factor 4 must come from a. For lcm(b,c)=15=3×5, the factor 5 must come from c. Therefore lcm(a,c) must be divisible by both 4 and 5, and is at least 20.","equation":"lcm(a,c)≥20"},
    {"title":"Show the lower bound is possible","body":"Choose a=4, b=3 and c=5. Their neighboring LCMs are 12 and 15 respectively, while lcm(4,5)=20. This achieves the lower bound."},
  ],
  "amc8-2016-22": [
    {"title":"Draw the enclosing trapezoid","body":"Let X be the intersection of CF and BE. Trapezoid CBFE has parallel bases CB=1 and EF=3 and height 4, so its area is 8.","equation":"(1+3)×4/2=8"},
    {"title":"Find the white triangle heights","body":"The unshaded triangles CBX and EFX are similar: their bases are parallel and their angles at X are vertical. Their heights are in the same ratio 1:3 as their bases; those heights sum to 4, so they are 1 and 3.","equation":"h_top=1, h_bottom=3"},
    {"title":"Subtract the white triangles","body":"The two unshaded triangles have areas 1/2 and 9/2. Subtract both from the trapezoid to isolate the black wings.","equation":"8−1/2−9/2=3"},
  ],
  "amc8-2016-23": [
    {"title":"Find the center triangle","body":"Let r be the common radius. EA=EB=AB=r, so EAB is equilateral and ∠AEB=60°."},
    {"title":"Find the two outer angles","body":"C,A,B,D occur in that order on the extended line. Since CA=EA=r and ∠CAE=180°−60°=120°, isosceles triangle CAE has base angle ∠CEA=(180°−120°)/2=30°. Similarly, ∠BED=30°."},
    {"title":"Add the angles at E","body":"The angle CED is the sum of ∠CEA, ∠AEB, and ∠BED.","equation":"30°+60°+30°=120°"},
  ],
  "amc8-2016-24": [
    {"title":"Place the digit 5","body":"Divisibility of QRS by 5 requires S=5 because 0 is not available."},
    {"title":"List every possible QR","body":"Divisibility of PQR by 4 is determined by its last two digits QR. Among the distinct digits 1, 2, 3 and 4, the only two-digit multiples of 4 are 12, 24 and 32."},
    {"title":"Check divisibility by 3","body":"If QR is 12, then R=2 and T must be 3 or 4; the digit sums 10 and 11 are not multiples of 3. If QR is 32, then R=2 and T is 1 or 4; the digit sums 8 and 11 fail. If QR is 24, then R=4, and T can be 1 or 3; only 4+5+3=12 is divisible by 3."},
    {"title":"Find the remaining digit","body":"The successful number has Q=2, R=4, S=5 and T=3, leaving P=1. It is 12453 and satisfies all three divisibility rules."},
  ],
  "amc8-2016-25": [
    {"title":"Locate the semicircle center","body":"Let O be the center. Tangency to the two equal sides means O is equidistant from them, so O lies on their angle bisector. In an isosceles triangle this bisector meets the base at its midpoint."},
    {"title":"Find the slanted side","body":"The altitude from the top vertex to O forms a right triangle with legs 8 and 15, so the slanted side has length 17.","equation":"√(8²+15²)=17"},
    {"title":"Express the same area in two ways","body":"The half-triangle has area 8×15/2=60. It also has area 17r/2, because the perpendicular distance from O to the slanted side is the radius r at the tangency point.","equation":"60=17r/2"},
    {"title":"Solve for the radius","body":"Multiply by 2 and divide by 17.","equation":"r=120/17"},
  ],
  "amc8-2017-04": [
    {"title": "Calculate using scientific notation", "body": "Multiply 3.15 by 7.928564, then multiply by 100, because the original factors are 3.15 × 10⁻⁴ and 7.928564 × 10⁶.", "equation": "3.15 × 7.928564 × 100 = 2497.49766"},
    {"title": "Compare the nearby choices", "body": "The product is between 2400 and 2500. Its difference from 2400 is less than 100, while the difference from 2100 is more than 300. All other choices are farther away, so 2400 is closest."},
  ],
  "amc8-2017-08": [
    {"title": "Rule out a prime house number", "body": "No two-digit prime can be even or divisible by 7. If primality were true, only the statement about the digit 9 could also be true, giving at most two true statements."},
    {"title": "Find the even multiples of 7", "body": "All three non-prime statements must be true. The two-digit multiples of 14 are 14, 28, 42, 56, 70, 84, and 98."},
    {"title": "Apply the digit clue", "body": "Only 98 contains a 9. Its units digit is 8."},
  ],
  "amc8-2017-09": [
    {"title": "Find the allowed totals", "body": "The number of marbles N is divisible by both 3 and 4, so N=12k for a positive integer k. The blue and red counts are 4k and 3k."},
    {"title": "Express the yellow count", "body": "After the blue and red marbles and the six green marbles, the remaining count is 12k−4k−3k−6=5k−6.", "equation": "Y=5k−6"},
    {"title": "Find the smallest feasible value", "body": "If k=1, the yellow count is negative, which is impossible. For k=2 it is 4, and every increase in k adds 5 yellow marbles. The minimum is therefore 4."},
  ],
  "amc8-2017-11": [
    {"title": "Consider whether the side length is odd or even", "body": "Let n be the tiles along each side. Each diagonal passes through n tiles. For even n the diagonals share no tile, giving 2n, an even number. Since the total is 37, n must be odd."},
    {"title": "Count the shared center tile", "body": "For odd n, exactly one central tile lies on both diagonals. Subtract the duplicate count.", "equation": "2n−1=37"},
    {"title": "Square the side length", "body": "Solving gives n=19, so the entire square contains 19×19 tiles.", "equation": "19²=361"},
  ],
  "amc8-2017-13": [
    {"title": "Count the decisive games", "body": "Each decisive game gives one win and one loss. A draw contributes neither, so the total number of wins equals the total number of losses regardless of draws."},
    {"title": "Count the known wins", "body": "Peter and Emma together won 4+3=7 games."},
    {"title": "Count the losses", "body": "All three players lost 2+3+3=8 games in total."},
    {"title": "Find the missing win", "body": "Kyler must have won 8−7=1 game."},
  ],
  "amc8-2017-25": [
    {"title": "Join the four points with straight segments", "body": "Triangle UST is equilateral with side 2, since US=UT=2 and the included angle is 60°. The chord of a 60° arc of radius 2 is also 2, so chords SR and TR are each length 2. Triangle SRT is therefore a second equilateral triangle with side 2."},
    {"title": "Find the area before accounting for curves", "body": "Together the two equilateral triangles form a rhombus. Each triangle has altitude √3 and area √3.", "equation": "A(rhombus)=2√3"},
    {"title": "Measure one curved cut-out", "body": "Each inward arc removes a circular segment: a 60° sector of radius 2 minus its equilateral triangle of side 2.", "equation": "A(segment)=2π/3−√3"},
    {"title": "Subtract both circular segments", "body": "Remove two equal segments from the rhombus to find the requested region.", "equation": "2√3−2(2π/3−√3)=4√3−4π/3"},
  ],
  "amc8-2018-03": [
    { title: "Find the elimination numbers", body: "Counting proceeds one integer at a time. The first five numbers that are multiples of 7 or contain the digit 7 are 7, 14, 17, 21, and 27. A student leaves at each of those numbers." },
    { title: "Track the changing circle", body: "Arn counts 1 and 7, so leaves at 7. Bob starts again at 8; after counting through the remaining five students, Cyd leaves at 14. Dan counts 15, Eve 16, and Fon 17, so Fon leaves. Bob counts 18, Cyd and Fon are already gone, then Dan 19, Eve 20, Bob 21. Bob leaves at 21." },
    { title: "Find the survivor", body: "Dan and Eve are left. Dan counts 22, Eve 23, Dan 24, Eve 25, Dan 26, and Eve 27. Eve must leave, so Dan is the sole survivor.", equation: "7 Arn; 14 Cyd; 17 Fon; 21 Bob; 27 Eve" },
  ],
  "amc8-2018-14": [
    { title: "Choose the greatest possible first digit", body: "No digit is zero, since the product is positive. The first digit must divide 120. Nine does not divide it, while eight does, and the remaining product of 15 can be made from four digits (5, 3, 1, 1). Thus the greatest feasible first digit is eight.", equation: "120 / 8 = 15" },
    { title: "Maximize the remaining digits from left to right", body: "The largest single-digit divisor of 15 is 5. After using it, the remaining product is 3. The largest next digit is 3, and the two remaining digits must both be 1.", equation: "N = 85311" },
    { title: "Check and sum the digits", body: "The product is 8 × 5 × 3 × 1 × 1 = 120. We chose the largest feasible digit at every position, so no greater five-digit number works.", equation: "8 + 5 + 3 + 1 + 1 = 18" },
  ],
  "amc8-2018-19": [
    { title: "Represent the signs by 1 and −1", body: "Let plus mean 1 and minus mean −1. Multiplying two signs implements exactly the pyramid rule: identical signs give 1, different signs give −1." },
    { title: "Track the signs upward", body: "If the bottom signs are a, b, c, d, the second row is ab, bc, cd. The third row is ab²c and bc²d. Since b²=c²=1, the top sign is abcd.", equation: "(ab²c)(bc²d) = ab³c³d = abcd" },
    { title: "Choose the fourth sign", body: "For each of the eight choices of a, b and c, exactly one choice of d makes their product 1. Thus exactly eight of the sixteen possible bottom rows give a plus at the top.", equation: "2³ × 1 = 8" },
  ],
  "amc8-2018-22": [
    { title: "Use a square of side 1", body: "Set D=(0,0), A=(0,1), B=(1,1), C=(1,0), E=(1/2,0). Scaling the actual square to side 1 leaves all area fractions unchanged." },
    { title: "Locate F", body: "Line AC has equation y=1−x. Line BE has equation y=2x−1. Equate the two expressions to get x=2/3 and y=1/3.", equation: "1−x=2x−1 ⇒ F=(2/3, 1/3)" },
    { title: "Split the quadrilateral into triangles", body: "Draw DF. Triangle AFD has base AD of length 1 and horizontal height 2/3, so its area is 1/3. Triangle DFE has base DE of length 1/2 and vertical height 1/3, so its area is 1/12. Thus AFED is 5/12 of the square, and dividing its given area by 5/12 gives the whole area.", equation: "1/3 + 1/12 = 5/12; 45 × 12/5 = 108" },
  ],
  "amc8-2018-23": [
    { title: "Count possible triangles", body: "Any choice of three different vertices gives one triangle. Order does not matter.", equation: "8 choose 3 = 56" },
    { title: "Count triangles with at least one octagon side", body: "Choose one of the eight octagon sides, then one of the other six vertices. This gives 48 counts. A triangle formed from three consecutive vertices contains two octagon sides and is counted twice; there are exactly eight such triples. No triangle can have three octagon sides, so subtract one copy of each of the eight double-counted triangles.", equation: "8 × 6 − 8 = 40" },
    { title: "Divide by all equally likely triangles", body: "Forty of the fifty-six triangles contain at least one side of the octagon.", equation: "40/56 = 5/7" },
  ],
  "amc8-2018-24": [
    { title: "Model the section of the cube", body: "For side length s, give the section vertices coordinates E=(0,0,s), J=(s,0,s/2), C=(s,s,0), and I=(0,s,s/2). Each edge of EJCI has length √(s²+s²/4), so the section is a rhombus." },
    { title: "Find its diagonals", body: "EC is a space diagonal of length s√3; JI joins the opposite vertical edge midpoints and has length s√2. Their horizontal projections run along perpendicular directions, and JI is horizontal, so the two diagonals meet at right angles.", equation: "EC=s√3; JI=s√2" },
    { title: "Compute the squared area ratio", body: "The rhombus area is half the product of its diagonals, s²√6/2. A face of the cube has area s². Divide the two areas to obtain R, then square.", equation: "R=√6/2; R²=6/4=3/2" },
  ],
  "amc8-2018-25": [
    { title: "Find the first possible base", body: "The lower bound is 2⁸+1=257. Since 6³=216 and 7³=343, the first included cube is 7³." },
    { title: "Find the last possible base", body: "The upper bound is 2¹⁸+1=262145. The cube of 64 equals 2¹⁸=262144, while 65³=274625 exceeds the upper bound. Thus 64 is the last possible base." },
    { title: "Count all the included bases", body: "Cubing is strictly increasing for positive integers, so every integer base from 7 through 64 yields one distinct cube in the interval.", equation: "64−7+1=58" },
  ],
  "amc8-2019-13": [
    { title: "Write the two-digit palindromes", body: "A two-digit palindrome repeats the same digit. If that digit is d, its value is 10d + d, or 11d. The possible digits are 1 through 9.", equation: "11, 22, 33, …, 99" },
    { title: "Every possible sum is divisible by 11", body: "All three distinct palindromes are multiples of 11, so their sum is also a multiple of 11. This is a necessary condition for the number N." },
    { title: "Start with the first three-digit multiple of 11", body: "No number from 100 through 109 is divisible by 11. The next number is 110, and it can be formed from three distinct two-digit palindromes.", equation: "110 = 11 + 22 + 77" },
    { title: "Check that 110 meets every condition", body: "110 is not a palindrome because its first and last digits differ. Since none of the smaller three-digit numbers could be a sum of three palindromes, 110 is the least possible N." },
    { title: "Add its digits", body: "Finally, add the three digits of N.", equation: "1 + 1 + 0 = 2" },
  ],
  "amc8-2019-19": [
    { title: "Count the head-to-head games", body: "The three leading teams play 18 games in total against the three bottom teams (three top teams, three bottom teams, two meetings per pair). The top teams also play six games against one another." },
    { title: "Find the maximum points available", body: "A decisive game gives three total points, and a draw gives just two. So the three top teams can collect at most three points per game against the bottom teams and at most three combined points per game among themselves.", equation: "18 × 3 + 6 × 3 = 72" },
    { title: "Use the three-way tie", body: "The three leaders end with equal points. Since together they can have at most 72, each has at most 24.", equation: "72 / 3 = 24" },
    { title: "Construct a tournament reaching the bound", body: "Have every top team win all six games against bottom teams. Between any two top teams, let each win one of their two games. Each top team then earns 18 + 6 = 24 points. Let each pair of bottom teams split their two games with one win apiece; each gets only six points. Thus a three-way tie at 24 is possible.", equation: "18 + 6 = 24" },
  ],
  "amc8-2019-20": [
    { title: "Solve the outer squared equation", body: "If the square of a real expression equals 16, that expression must equal 4 or −4. Apply this to x² − 5.", equation: "x² − 5 = 4 or x² − 5 = −4" },
    { title: "Solve each branch", body: "Adding 5 to each equation gives x² = 9 or x² = 1. Each equation has two distinct real solutions because its right-hand side is positive.", equation: "x = ±3 or x = ±1" },
    { title: "Check all four values", body: "For x = 3 or −3, x² = 9 and the expression equals (9 − 5)² = 16. For x = 1 or −1, x² = 1 and the expression equals (1 − 5)² = 16." },
    { title: "Count the distinct real solutions", body: "The two branches exhaust the possibilities for x² − 5, and they give disjoint pairs. The four values −3, −1, 1, 3 are therefore exactly the real solutions.", equation: "4 solutions" },
  ],
  "amc8-2019-24": [
    { title: "Find the areas on either side of BD", body: "Triangles ABD and CBD have bases AD and DC on the same line, and share the altitude from B. Their areas are in the ratio 1 to 2, so ABD has area 120 and CBD has area 240.", equation: "[ABD] = 120, [CBD] = 240" },
    { title: "Use E as the midpoint", body: "Since E is the midpoint of BD, BE and ED have equal lengths. From A, these bases give two equal-area triangles: ABE and ADE, each of area 60. From C, triangles CBE and CDE each have area 120.", equation: "[ABE] = 60; [CBE] = 120" },
    { title: "Compare the triangles on AF", body: "The area of AEC is [ADE] + [CDE] = 60 + 120 = 180. Triangles ABE and ACE share base AE and have altitudes in the ratio BF:FC, since B and C lie on the same line through F. Thus BF:FC = [ABE]:[ACE] = 60:180 = 1:3. This is the ratio shown by the balance-point illustration.", equation: "BF:FC = 1:3" },
    { title: "Solve for the small triangle", body: "Triangles ABF and ABC share an altitude from A to BC, so [ABF] = (1/4) × 360 = 90. Since E lies on AF, subtract triangle ABE from triangle ABF to get EBF.", equation: "[EBF] = 90 − 60 = 30" },
  ],
  "amc8-2020-03": [
    { title: "Find the garden's area", body: "The whole rectangular garden is planted, so multiply the two side lengths to find the number of square feet of soil.", equation: "6 × 8 = 48 square feet" },
    { title: "Count the strawberry plants", body: "Each square foot holds four plants. Multiply the area by four plants per square foot.", equation: "48 × 4 = 192 plants" },
    { title: "Find the expected harvest", body: "Each plant produces ten strawberries on average, so multiply the number of plants by ten strawberries per plant.", equation: "192 × 10 = 1920 strawberries" },
    { title: "Check the units", body: "Another way to group the same multiplication is four plants per square foot times ten strawberries per plant, giving forty strawberries per square foot. Multiply that rate by the area, not the perimeter.", equation: "48 × (4 × 10) = 1920" },
  ],
  "amc8-2020-21": [
    { title: "Use the board's columns", body: "Label the eight columns 1 through 8. P starts in column 6 and Q ends in column 7. Every step goes exactly one row up and one column left or right; no step may go outside columns 1 through 8." },
    { title: "Count paths one row at a time", body: "Start with one path at P and zero at every other square. The count at any square in the next row is the sum of the counts of its two diagonal neighbors below, counting an off-board neighbor as zero. After steps 1 and 2, the counts are: columns 5,7: 1,1; columns 4,6,8: 1,2,1." },
    { title: "Carry the counts upward", body: "At steps 3 through 6, list counts in columns left to right on reachable white squares, starting at the leftmost nonzero count: step 3: 1,3,3; step 4: 1,4,6,3; step 5: 1,5,10,9; step 6: 6,15,19,9." },
    { title: "Add the two squares below Q", body: "The last step to Q can only come from columns 6 and 8 of the previous row, with 19 and 9 paths respectively. They are disjoint because they have different penultimate squares. Their sum counts every valid path without counting any that leave the board.", equation: "19 + 9 = 28" },
  ],
  "amc8-2022-04": [
    { title: "Identify the two reflection lines", body: "Treat their intersection as the origin. The horizontal line p is the x-axis, and the diagonal line q is y = x. The upright M begins in the region above q and right of the vertical axis." },
    { title: "Reflect each point across q", body: "For reflection in y = x, swap the coordinates of every point of the letter. A point (x, y) moves to (y, x). The M moves to the wedge between q and the horizontal line." },
    { title: "Reflect each point across p", body: "Reflect the intermediate point across the horizontal axis: its horizontal coordinate stays fixed, and its vertical coordinate changes sign.", equation: "(x, y) → (y, x) → (y, −x)" },
    { title: "Recognize the clockwise quarter-turn", body: "The final transformation (x, y) → (y, −x) rotates the entire letter 90 degrees clockwise. Its top faces right, and it lies in the lower-right quadrant. Compare the orientation of the two candidates there: E shows this clockwise rotation." },
  ],
  "amc8-2022-15": [
    { title: "Price per ounce is a slope", body: "For any plotted point, divide its price by its weight. On this scatter plot that is the slope of the ray from the origin to that point.", equation: "unit price = price / weight" },
    { title: "Keep the cheapest jar at each weight", body: "At a fixed weight, the lowest dot gives the smallest price per ounce. The weights shown are 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5 and 5 ounces." },
    { title: "Compare the whole scatter plot", body: "The minimum prices at those weights are approximately $1.20, $2.10, $2.00, $2.70, $2.50, $3.80, $3.90, $4.75 and $4.50 respectively. Dividing each by its own weight shows the shallowest ray from the origin meets the dot at 3 ounces." },
    { title: "Choose the best value", body: "The three-ounce jar costs about $0.83 per ounce. The lowest price per ounce for five ounces is $0.90, and the other weights are all higher than $0.83. So the requested weight is 3 ounces.", equation: "2.50 / 3 ≈ 0.83" },
  ],
  "amc8-2022-19": [
    { title: "Count the scores below 85", body: "There are 2 scores of 65, 2 of 70, 4 of 75 and 5 of 80. These 13 scores are below 85. The other seven are already at least 85.", equation: "2 + 2 + 4 + 5 = 13" },
    { title: "Bound the two middle scores", body: "Each score can increase by at most 5. The 13 scores originally at or below 80 therefore remain at or below 85. In particular, the 11th score is at most 85, so a median of 85 requires both the 10th and 11th scores to equal 85." },
    { title: "At least four scores must cross the threshold", body: "To make the 10th score at least 85, there must be at most 9 scores below 85. Only students initially scoring 80 can move from below 85 to 85 with a five-point increase. With at most three increases, at least 10 scores are still below 85 and the median is less than 85.", equation: "13 − 9 = 4" },
    { title: "Four increases suffice", body: "Raise four of the five 80s to 85. There are now exactly nine scores below 85 and six scores equal to 85. Both middle positions are 85, so the median is 85 and four students are enough.", equation: "(85 + 85) / 2 = 85" },
  ],
  "amc8-2023-03": [
    { title: "Read the temperature and wind speed", body: "Use the given approximation with 36°F for the air temperature and 18 mph for wind speed.", equation: "wind chill = 36 − 0.7 × 18" },
    { title: "Multiply before subtracting", body: "For each additional mile per hour of wind, the estimate decreases by 0.7°F." },
    { title: "Calculate the wind adjustment", body: "Multiply 0.7 by 18 to find how much colder it feels.", equation: "0.7 × 18 = 12.6" },
    { title: "Choose the nearest value", body: "Subtract 12.6 from 36. The result is 23.4°F, closest to 23°F among the listed options.", equation: "36 − 12.6 = 23.4 ≈ 23" },
  ],
  "amc8-2023-06": [
    { title: "Place one digit in each box", body: "There are two bases and two exponents, and exactly one of the four digits is zero." },
    { title: "A zero base makes the product zero", body: "If zero is in a base, its exponent must be positive. That factor is zero, making the entire product zero.", equation: "0² × 2³ = 0" },
    { title: "Use zero as an exponent", body: "Any of the nonzero bases raised to zero gives 1. The other factor uses two of the remaining digits 2, 2, and 3.", equation: "2³ × 2⁰ = 8" },
    { title: "Compare all remaining powers", body: "The only distinct possibilities for the other factor are 2², 2³, and 3². Their values are 4, 8, and 9. So the maximum is 9, achieved by using all four digits in 3² × 2⁰.", equation: "3² × 2⁰ = 9" },
  ],
  "amc8-2023-17": [
    { title: "Label the vertices of Q", body: "Name its top vertex Z, bottom-left X, and bottom-right Y. In a regular octahedron each vertex has one opposite vertex, denoted −X, −Y, or −Z. Every triangular face contains one vertex from each opposite pair." },
    { title: "Follow the triangles as the net folds", body: "Crossing a shared edge keeps its two vertices and replaces the third by its opposite. Starting at Q with X, Y, Z, face 6 has X, −Y, Z; face 5 has X, −Y, −Z; face 4 has −X, −Y, −Z." },
    { title: "Continue around the net", body: "Face 3 uses −X, Y, −Z. Face 1 uses −X, Y, Z. So face 1 and Q share the edge YZ, while face 6 and Q share XZ." },
    { title: "Find the face on the right", body: "The edge YZ is Q's right-hand edge in the flat net. On folding, face 1 closes against that edge, making it the face to the right of Q. Face 2 closes across the remaining base edge.", equation: "Face 1" },
  ],
  "amc8-2023-22": [
    { title: "Express the terms using the first two", body: "Let the first two positive integers be A and B. The next four terms are AB, AB², A²B³, and A³B⁵.", equation: "A³B⁵ = 4000" },
    { title: "Factor the target", body: "Every prime factor of A or B must appear in 4000. Factor 4000 into powers of 2 and 5.", equation: "4000 = 2⁵ × 5³" },
    { title: "Match the prime exponents", body: "For the prime 2, if it appears a times in A and b times in B, then 3a + 5b = 5. The only nonnegative integer solution is a = 0, b = 1. For the prime 5, 3a + 5b = 3 has only a = 1, b = 0. Thus A = 5 and B = 2.", equation: "A = 5, B = 2" },
    { title: "Check the sequence", body: "Multiply consecutive terms to build 5, 2, 10, 20, 200, 4000. The sixth term is correct, and the first is 5.", equation: "5, 2, 10, 20, 200, 4000" },
  ],
  "amc8-2026-12": [
    { title: "Start with the sum of 10", body: "The two digits on the left edge marked 10 must be 4 and 6, because each digit from 1 through 6 can be used only once." },
    { title: "Rule out one placement", body: "If the bottom-left circle contained 4, its neighbor along the base would also have to be 4 to make the sum 8. Repeating a digit is not allowed. Therefore the bottom-left circle is 6 and the circle above it on the left is 4.", equation: "8 − 4 = 4 (a repeated digit)" },
    { title: "Find the top digit", body: "The sum from the left-middle circle to the top is 9, so the top circle contains 5.", equation: "9 − 4 = 5" },
    { title: "Check all six circles", body: "Starting at the top and going down the left side, along the base, and back up the right side gives 5, 4, 6, 2, 3, 1. All six digits appear once, and the sums are 9, 10, 8, 5, 4, and 6. The answer is 5." },
  ],
  "amc8-2026-15": [
    { title: "Count the neighbors each cube needs", body: "Each cube has two gray faces that meet at an edge. To hide both, it must touch two different cubes on those two adjacent faces. With only one or two cubes, that is impossible." },
    { title: "Why three cubes do not work", body: "If there were three cubes, each would need to touch both others face-to-face. Place the other two cubes against the adjacent gray faces of one cube. Those two neighbors meet only along an edge, not a face, so they cannot hide their remaining gray faces against each other." },
    { title: "Build a four-cube square", body: "Arrange four cubes in a flat 2 by 2 square. Each cube has two neighbors on adjacent faces. Rotate each cube so that both its gray faces point inward toward its neighbors. All exposed faces are white." },
    { title: "Conclude the minimum", body: "Four cubes work, and fewer than four cannot. Thus the fewest possible cubes is 4." },
  ],
  "amc8-2026-17": [
    { title: "Identify the forbidden neighbor pairs", body: "Label the students A, B, C, D from left to right in their original seats. The unordered pairs AB, BC, and CD must not appear next to each other again." },
    { title: "Find all allowed neighbor pairs", body: "Of the six possible unordered pairs, only AC, AD, and BD are allowed. Any new row of four students needs three distinct adjacent pairs, so it has to use all three of these." },
    { title: "Connect the allowed pairs", body: "The three pairs form a single chain C–A–D–B. We can read this chain from either end, but no other order can use all three allowed pairs.", equation: "CADB or BDAC" },
    { title: "Count the rearrangements", body: "The two orders are reverses of one another and both avoid every forbidden pair. There are exactly 2 rearrangements." },
  ],
  "amc8-2025-05": [
    { title: "Measure the shortest route on the grid", body: "Every horizontal or vertical grid edge is one block. To get between two intersections, count the necessary horizontal and vertical moves. Any detour adds distance, while a path that makes only those moves achieves the minimum." },
    { title: "Travel from F to A", body: "Move one block right and two blocks down.", equation: "1 + 2 = 3" },
    { title: "Travel from A to B", body: "From A move seven blocks left and three down.", equation: "7 + 3 = 10" },
    { title: "Travel from B to C", body: "From B move two blocks right and four up.", equation: "2 + 4 = 6" },
    { title: "Return to the factory", body: "C to F takes four blocks right and one up. Add the four shortest legs; each can be achieved without a detour.", equation: "3 + 10 + 6 + 5 = 24" },
  ],
  "amc8-2025-11": [
    { title: "Use exactly twelve squares", body: "Three tetrominoes cover 12 cells, just enough for the 3 by 4 rectangle. We need a tiling that includes an S." },
    { title: "Make a concrete arrangement", body: "Put S in columns two and three of the middle row and columns three and four of the bottom row. Label the other tiles X and Y. Read the finished rows from top to bottom: X Y Y Y; X S S Y; X X S S." },
    { title: "Fit the first L tile", body: "X occupies the entire left column and one extra square at its bottom. It is an L tetromino." },
    { title: "Fit the second L tile", body: "Y occupies the last three cells of the top row and one cell below its right end. It is another L tetromino. This arrangement fills every cell exactly once, with one S and two Ls, so the matching choice is C." },
  ],
  "amc8-2025-12": [
    { title: "Build a circle at the center", body: "The rows contain 2, 4, 6, 6, 4, and 2 squares. Take the middle of the region as the origin. A nearest inward corner is two units right and one unit up; the other seven such corners are its reflections and quarter-turns.", equation: "r = √(2² + 1²) = √5" },
    { title: "Check that the centered circle fits", body: "The boundary steps run along coordinates 1, 2, or 3 units from the center. The nearest point on each step is an inward corner at distance √5, or an outer edge at distance 3. Thus a radius of √5 fits." },
    { title: "Prove no off-center circle is larger", body: "By reflecting, any candidate center can be placed in the upper-right quarter. If its coordinates x and y are both between 0 and 2, the boundary corner (2, 1) is at most √5 away, since 2 − x is at most 2 and |1 − y| at most 1. If either coordinate exceeds 2, the center lies in an outer tip, at most one unit from an outer edge. A circle cannot extend past the boundary.", equation: "(2 − x)² + (1 − y)² ≤ 5" },
    { title: "Calculate the maximum area", body: "The centered circle reaches the upper bound, so no larger circle fits. Its area is π times the square of its radius.", equation: "π(√5)² = 5π" },
  ],
  "amc8-2025-14": [
    { title: "Locate the middle two entries", body: "The six-number list has median equal to the average of entries three and four. If N is at least 7, those entries are both 7." },
    { title: "Rule out a smaller N", body: "If N is less than 7, the middle entries are 6 and 7, or N and 7 with 6 < N < 7. Their average is at least 6.5. But the mean would be less than (50 + 7)/6 = 9.5, which is less than twice 6.5. So N cannot be smaller than 7." },
    { title: "Use the required mean", body: "The median is therefore 7 and the mean must be 14. The six numbers must add to 84.", equation: "6 × 14 = 84" },
    { title: "Find the missing entry", body: "The original five numbers add to 50. Subtract from the required total, and check that the resulting N is indeed at least 7.", equation: "84 − 50 = 34" },
  ],
  "amc8-2025-20": [
    { title: "Follow one full round", body: "Sarika eats 1/2 of the original block, Dev eats 1/4, Rajiv eats 1/8. After three turns, 1/8 of the original block remains." },
    { title: "Recognize a smaller copy of the same process", body: "The remaining 1/8 is shared in exactly the same order and proportions, so the amounts in each new round are one eighth of the previous round." },
    { title: "Collect Sarika’s bites", body: "Sarika eats first in every round. Her total s, if the process kept going indefinitely, is 1/2 + 1/16 + 1/128 + … . After the first bite, her later bites together equal one eighth of s.", equation: "s = 1/2 + s/8" },
    { title: "Solve and interpret the approximation", body: "Subtract s/8 from both sides and solve. The actual process stops with only a tiny bit left over, so this value is an excellent approximation.", equation: "(7/8)s = 1/2; s = 4/7" },
  ],
  "amc8-2025-21": [
    { title: "Join consecutive grades only across non-walkways", body: "Imagine listing the pods from grade 1 through grade 7. Every consecutive pair must be a pair without a walkway. Pod C has walkways to A, B, D, E, and F, leaving only G as a possible consecutive-grade neighbor. Pod F has walkways to A, B, C, E, and G, leaving only D." },
    { title: "Force the endpoints", body: "Grades 2 through 6 each need two distinct consecutive-grade neighbors, so C and F must have grades 1 and 7 in either order. Choose C = 1 and F = 7, which forces G = 2 and D = 6. Reversing every grade gives the other case." },
    { title: "Fill the three middle positions", body: "A can have consecutive grades only with D and E. Since A is an internal pod, both must be its consecutive-grade neighbors. Therefore A = 5 and E = 4. B takes grade 3; the entire order C, G, B, E, A, D, F uses only pairs without walkways." },
    { title: "Add the requested grades", body: "C and F add to 8 because they are the endpoints, and E is always the middle grade 4, even if the order is reversed.", equation: "1 + 4 + 7 = 12" },
  ],
  "amc8-2025-22": [
    { title: "Count coats and gaps", body: "With n coats there are n + 1 gaps, including the gaps before the first coat and after the last. Each gap has g empty hooks. Both n and g are positive integers.", equation: "n + (n + 1)g = 35" },
    { title: "Factor after adding one", body: "Add one to both sides of the equation, then combine n + 1 with the common factor in the second term.", equation: "(n + 1) + (n + 1)g = 36;  (n + 1)(g + 1) = 36" },
    { title: "Find the possible factors", body: "Since n and g are at least 1, both factors are at least 2. The allowed values of n + 1 are exactly the divisors of 36 strictly between 1 and 36.", equation: "2, 3, 4, 6, 9, 12, 18" },
    { title: "Read off the number of coat counts", body: "Each factor determines one possible gap size and one coat count. Subtract 1 from each listed factor to get the distinct coat counts.", equation: "1, 2, 3, 5, 8, 11, 17: seven possibilities" },
  ],
  "amc8-2025-23": [
    { title: "Factor the number", body: "Write a candidate as k² − 1. Because the candidate has four digits, the factors k − 1 and k + 1 both exceed 1. By unique prime factorization, the candidate is a product of exactly two primes precisely when both of these factors are prime.", equation: "k² − 1 = (k − 1)(k + 1)" },
    { title: "Use the final two digits", body: "A number ending in 99 has its successor ending in 00. Thus 100 divides k², and k must be divisible by both 2 and 5, so 10 divides k. The allowed positive roots are 40 through 100 by tens.", equation: "k = 40, 50, 60, 70, 80, 90, 100" },
    { title: "Eliminate roots with composite neighbors", body: "For k = 40, 50, 70, 80, 90, or 100, at least one of k − 1 and k + 1 is composite: 39 = 3 × 13; 49 = 7 × 7; 69 = 3 × 23; 81 = 9 × 9; 91 = 7 × 13; or 99 = 9 × 11." },
    { title: "Check the remaining candidate", body: "For k = 60, both 59 and 61 are prime: neither is divisible by 2, 3, 5, or 7, the only primes below their square roots. The number 3599 meets all three requirements. There is exactly one.", equation: "60² − 1 = 3599 = 59 × 61" },
  ],
  "amc8-2024-06": [
    { title: "Compare the ends and middle separately", body: "All four rinks have the same shape. Path P follows the perimeter. Paths S and Q follow the same curved ends but cross the rectangular middle. Path R keeps the straight sides and cuts across parts of the curved ends." },
    { title: "R is shorter than P", body: "The straight sides have equal length in P and R. A straight chord between two points on a curve is shorter than the arc between those same points. R replaces portions of the two curved ends with straight cuts, so R is shorter than P.", equation: "R < P" },
    { title: "P is shorter than S", body: "Their curved ends are equal. S replaces each straight vertical traverse of the middle with a diagonal across the rink. Each diagonal is longer because it covers the same vertical distance and a positive horizontal distance.", equation: "P < S" },
    { title: "S is shorter than Q", body: "Their curved ends are equal too. Each full-height diagonal in S corresponds to two half-height diagonals in Q. Two half-height diagonals have the same total length as the hypotenuse of a right triangle with full height and twice the rink width. That hypotenuse is longer than S’s diagonal, whose horizontal leg is only one rink width.", equation: "S < Q" },
    { title: "Combine the comparisons", body: "Each comparison is strict, so the order from shortest to longest is R, P, S, Q.", equation: "R < P < S < Q" },
  ],
  "amc8-2024-07": [
    { title: "The one-by-four tiles must lie horizontally", body: "The board has only three rows, so a four-square strip cannot stand vertically. A two-by-two tile and a horizontal one-by-four tile each cover four cells.", equation: "3 × 7 = 21 cells" },
    { title: "Each row needs an odd number of single tiles", body: "A two-by-two tile covers two cells in a row and a strip covers four. Either contribution is even. A row has seven cells, so the remaining cells in that row must be odd in number, at least one. Across three rows we need at least three singles." },
    { title: "Use the total area", body: "Every larger tile covers exactly four cells, so after covering twenty-one cells the number of single tiles must leave a remainder of one when divided by four. The first such number at least three is five.", equation: "21 − 4k = 1, 5, 9, …" },
    { title: "Construct a layout with exactly five", body: "Place a two-by-two square in the upper-left corner and another in the lower-right. Put a strip in top-row columns 3–6 and another in bottom-row columns 2–5. They do not overlap. This leaves one single in the top row, three in the middle, and one in the bottom.", equation: "21 − 4 × 4 = 5" },
  ],
  "amc8-2024-13": [
    { title: "Track the bunny's height", body: "Write U for up and D for down. Buzz starts and ends at height zero, cannot go below ground, and makes six hops." },
    { title: "Three ups and three downs", body: "The number of up hops must equal the number of down hops, so there are three of each. The first hop is U; the last is D. Count the possibilities according to the second hop." },
    { title: "Second hop is D or U", body: "If the first two hops are UD, the remaining four hops return to ground without going below it. They can only be UDUD or UUDD, giving two possibilities. If the first two hops are UU, the third can be U (forcing UUU DDD) or D (leaving one U and two D, which must finish as UDD or DUD). This gives three more." },
    { title: "List all five sequences", body: "The complete list is UDUDUD, UDUUDD, UUUDDD, UUDUDD, and UUDDUD. Check that each stays at or above ground after every hop. The cases cannot overlap because their prefixes differ.", equation: "2 + 3 = 5 ways" },
  ],
  "amc8-2024-15": [
    { title: "Write the repeated blocks as products", body: "FLYFLY is the three-digit number FLY multiplied by 1000, plus another FLY. The same holds for BUGBUG.", equation: "FLYFLY = 1001 × FLY; BUGBUG = 1001 × BUG" },
    { title: "Cancel the shared factor", body: "Divide both sides by 1001. Maximizing the original six-digit number is equivalent to maximizing its three-digit block.", equation: "8 × FLY = BUG" },
    { title: "Test the largest possible block", body: "BUG is at most 999. Since 8 × 125 = 1000, FLY is at most 124. But 8 × 124 = 992 repeats the digit 9 within BUG; it also shares digit 2 with FLY. Either violates distinctness.", equation: "124 × 8 = 992" },
    { title: "The next block works", body: "123 × 8 = 984, and all six digits 1, 2, 3, 9, 8, 4 are distinct. So 123 is the largest possible FLY, and BUG is 984.", equation: "123 + 984 = 1107" },
  ],
  "amc8-2024-20": [
    { title: "Group vertices by distance from P", body: "Let s be the cube's side length. Q, S and W are one edge from P (distance s). V, R and T are each a face diagonal from P (distance s√2). U is the only space-diagonal vertex (distance s√3)." },
    { title: "Rule out edges and space diagonals", body: "The three edge-neighbors of P lie in three perpendicular directions. Any two of Q, S and W are separated by a face diagonal, not an edge, so none can make an equilateral triangle of side s with P. The space-diagonal length cannot work because only one vertex is that far from P." },
    { title: "The face diagonals work", body: "Each pair of V, R and T differs along exactly two of the cube's perpendicular directions, so each pair is also a face diagonal. Together with P, these four vertices form a regular tetrahedron.", equation: "PV = PR = PT = VR = VT = RT = s√2" },
    { title: "Choose any two of the three", body: "The three equilateral triangles containing P are PVR, PVT and PRT. The triangle VRT does not contain P and is excluded.", equation: "3 triangles" },
  ],
  "amc8-2024-23": [
    { title: "Start with the illustrated segment", body: "The example moves two units right and four down. It begins at a grid corner and immediately enters the first cell. It passes through the interior grid corner (1, 2), crossing both a vertical and a horizontal line at once." },
    { title: "Count crossings between the endpoints", body: "After entering its first cell, the segment crosses one interior vertical grid line and three interior horizontal lines. At the corner crossing, count the two simultaneous crossings only once because the segment enters only one new cell. Cells merely touched at a corner are not colored.", equation: "1 + 1 + 3 − 1 = 4 cells" },
    { title: "Break the long segment into identical short ones", body: "The long segment moves 3000 units right and 5000 up. Since their greatest common divisor is 1000, it consists of 1000 copies of a segment moving 3 right and 5 up, joined at grid corners. Because 3 and 5 have no common factor greater than 1, no such short segment meets a corner in its interior. It therefore enters one cell and crosses two vertical and four horizontal lines separately.", equation: "1 + 2 + 4 = 7 cells per copy" },
    { title: "Add the copies", body: "Each short segment ends where the next starts, at a corner. They color distinct cells because every copy moves into the next block of three columns and five rows. Multiply the seven cells by one thousand.", equation: "1000 × 7 = 7000 cells" },
  ],
};

export function getReviewedWrittenSolution(problem: Problem): SolutionStep[] {
  return reviewed[problem.id] ?? problem.solutionSteps;
}

// Accessible transcriptions and clarifications from existing licensed problem material.
export function getReviewedStatement(problem: Problem): string {
  if (problem.id === "amc8-1999-08") return "Six squares are colored, front and back, and hinged together in a cube net. The net has G in the center, B above G, R to the left of B, Y to the right of G, O to the right of Y, and W below Y. Here R is red, B blue, O orange, Y yellow, G green, and W white. When folded into a cube, which face is opposite the white face W?";
  if (problem.id === "amc8-1999-17") return "At Central Middle School, 108 students will eat an average of two cookies apiece. A cookie recipe makes 15 cookies and uses 2 eggs. They will make only full recipes, not partial recipes. Walter can buy eggs by the half-dozen. How many half-dozens should he buy to make enough cookies, with some eggs and some cookies possibly left over?";
  if (problem.id === "amc8-1999-19") return "The same cookie recipe makes 15 cookies and uses 3 tablespoons of butter. Walter and Gretel must make enough pans of cookies to supply 216 cookies, using only full recipes, not partial recipes. There are 8 tablespoons in a stick of butter. How many sticks of butter will be needed, with some butter possibly left over?";
  if (problem.id === "amc8-2000-12") return "A block wall 100 feet long and 7 feet high will be constructed using blocks that are 1 foot high and either 2 feet long or 1 foot long (no blocks may be cut). The vertical joins in the blocks must be staggered as shown, and the wall must be even on the ends. What is the smallest number of blocks needed to build this wall?";
  if (problem.id === "amc8-2001-19") return "Car M traveled at a constant speed for a given time. This is shown by the dashed line. Car N traveled at twice the speed for the same distance. If Car N's speed and time are shown as a solid line, which graph illustrates this?";
  if (problem.id === "amc8-2002-14") return "A merchant offers a large group of items at 30% off. Later, the merchant takes 20% off these sale prices and claims the final price is 50% off the original price. What is the total discount?";
  if (problem.id === "amc8-2003-10") return "Problems 8, 9 and 10 use the same cookie-shape data. Four friends, Art, Roger, Paul and Trisha, bake cookies of the same thickness. Art's cookies are trapezoids, Roger's are rectangles, Paul's are parallelograms, and Trisha's are triangles, as shown. Each friend uses the same amount of dough, and Art makes exactly 12 cookies. How many cookies will be in one batch of Trisha's cookies?";
  if (problem.id === "amc8-2003-12") return "When a fair six-sided die is tossed on a table top, the bottom face cannot be seen. What is the probability that the product of the numbers on the five visible faces is divisible by 6?";
  if (problem.id === "amc8-2003-18") return "Each of the twenty dots on the graph represents one of Sarah's classmates. Classmates who are friends are connected with a line segment. For her birthday party, Sarah is inviting only her friends and those classmates who are friends with at least one of her friends. How many classmates will not be invited to Sarah's party?";
  if (problem.id === "amc8-2003-20") return "What is the measure of the acute angle formed by the hands of the clock at 4:20 AM?";
  if (problem.id === "amc8-2003-25") return "In the figure, the area of square WXYZ is 25 square centimeters. The four smaller squares have sides 1 cm long, either parallel to or coinciding with the sides of the large square. In triangle ABC, AB = AC, and when triangle ABC is folded over side BC, point A coincides with O, the center of square WXYZ. What is the area of triangle ABC, in square centimeters?";
  if (problem.id === "amc8-2005-11") return "The sales tax rate in Bergville is 6%. During a sale at the Bergville Coat Closet, the price of a coat is discounted 20% from its $90.00 price. Two clerks, Jack and Jill, calculate the bill independently. Jack rings up $90.00 and adds 6% sales tax, then subtracts 20% from this total. Jill rings up $90.00, subtracts 20% of the price, then adds 6% of the discounted price for sales tax. What is Jack's total minus Jill's total?";
  if (problem.id === "amc8-2006-08") return "The table shows some of the results of a survey by radio station KAMC. What percentage of the males surveyed listen to the station?";
  if (problem.id === "amc8-2011-07") return "The four congruent large squares shown are partitioned into congruent triangles or rectangles. A region of each square is enclosed by thick outlines. What percentage of the total area of the four squares lies inside those thick outlines?";
  if (problem.id === "amc8-2011-25") return "A circle with radius 1 is inscribed in a square and circumscribed about another square as shown. Which fraction is closest to the ratio of the circle's shaded area to the shaded area between the two squares?";
  if (problem.id === "amc8-2012-02") return "In the county of East Westmore, statisticians estimate there is a baby born every 8 hours and a death every day. To the nearest hundred, how many people are added to the population of East Westmore each year?";
  if (problem.id === "amc8-2012-07") return "Isabella must take four 100-point tests in her math class. Her goal is to achieve an average grade of at least 95 on the tests. Her first two test scores were 97 and 91. After seeing her score on the third test, she realized she can still reach her goal. What is the lowest possible score she could have made on the third test?";
  if (problem.id === "amc8-2013-22") return "Toothpicks are used to make a grid that is 60 toothpicks long and 32 toothpicks high. How many toothpicks are used altogether?";
  if (problem.id === "amc8-2013-25") return "A ball with diameter 4 inches starts at point A to roll along the track shown. The track is comprised of 3 semicircular arcs whose radii are R1=100 inches, R2=60 inches, and R3=80 inches, respectively. The ball always remains in contact with the track and does not slip. What is the distance in inches the center of the ball travels over the course from A to B?";
  if (problem.id === "amc8-2014-23") return "Three members of the Euclid Middle School girls' softball team have 2-digit prime uniform numbers. Ashley says the sum of Bethany's and Caitlin's numbers is today's date. Bethany says the sum of Ashley's and Caitlin's numbers is her birthday earlier this month. Caitlin says the sum of Ashley's and Bethany's numbers is her birthday later this month. What number does Caitlin wear?";
  if (problem.id === "amc8-2015-01") return "How many square yards of carpet are required to cover a rectangular floor that is 12 feet long and 9 feet wide? (There are 3 feet in a yard.)";
  if (problem.id === "amc8-2015-18") return "An arithmetic sequence is a sequence in which the same constant is added to each term to get the next, such as 2, 5, 8, 11, 14. Each row and each column in a 5 by 5 array is an arithmetic sequence with five terms. The top-left entry is 1, the top-right entry is 25, the bottom-left entry is 17, the bottom-right entry is 81, and the center is X. What is X?";
  if (problem.id === "amc8-2016-21") return "A box contains 3 red chips and 2 green chips. Chips are drawn randomly, one at a time without replacement, until all 3 of the reds are drawn or until both green chips are drawn. What is the probability that the 3 reds are drawn?";
  if (problem.id === "amc8-2018-02") return "What is the value of (1 + 1/1) × (1 + 1/2) × (1 + 1/3) × (1 + 1/4) × (1 + 1/5) × (1 + 1/6)?";
  if (problem.id === "amc8-2018-17") return problem.statement.replace("while Ella rides her bicycle toward Bella’s house", "while Ella starts riding her bicycle toward Bella’s house at the same time");
  if (problem.id === "amc8-2019-17") return "What is the value of the product ((1 × 3)/(2 × 2)) × ((2 × 4)/(3 × 3)) × ((3 × 5)/(4 × 4)) × ⋯ × ((97 × 99)/(98 × 98)) × ((98 × 100)/(99 × 99))?";
  if (problem.id === "amc8-2019-22") return problem.statement.replace("lowered the new price by the same amount", "decreased the new price by the same percent");
  if (problem.id === "amc8-2020-22") return "A machine transforms a positive integer N into N/2 if N is even, or 3N + 1 if N is odd. For example, six successive applications starting at 7 give 7 → 22 → 11 → 34 → 17 → 52 → 26. When the same six-step process is applied to a different starting value of N, the final output is 1. What is the sum of all such positive integers N?";
  if (problem.id === "amc8-2022-08") return "What is the value of (1/3) × (2/4) × (3/5) × ⋯ × (18/20) × (19/21) × (20/22)?";
  if (problem.id === "amc8-2022-12") return problem.statement + " Spinner A is on the left, and Spinner B is on the right; each has four equally sized sectors.";
  if (problem.id === "amc8-2022-22") return problem.statement.replace("the bus and Zia start at the same time toward the library", "the bus and Zia leave their respective stops at the same time toward the library");
  return problem.id === "amc8-2025-02" ? "The table below shows the ancient Egyptian hieroglyphs that were used to represent different numbers. For example, the number 32 is represented by three arches and two strokes. What number is represented by the combination of hieroglyphs shown below?" : problem.statement;
}
