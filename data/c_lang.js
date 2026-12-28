window.NCU_DATA = window.NCU_DATA || {};
window.NCU_DATA.c_lang = {
  id: "c_lang",
  name: "C语言程序设计",
  shortName: "C语言",
  icon: "C",
  accent: "#38bdf8",
  defaultExamDate: "2027-01-08",
  summary: "攻克运算符优先级、指针进阶、内存布局、宏陷阱与文件 I/O，死磕读程序写结果与编程大题。",
  cheatSheets: [
    {
      id: "c-1",
      title: "运算符优先级、短路求值与位运算",
      tag: "高频易错",
      points: [
        { k: "优先级总口诀", v: "括号成员 > 单目(! ~ ++ -- * & sizeof) > 算术(* / % > + -) > 移位(<< >>) > 关系(< <= > >= > == !=) > 按位(& > ^ > |) > 逻辑(&& > ||) > 条件(?:) > 赋值(= +=) > 逗号(,)", tip: "算术高于移位高于关系；&& 高于 ||；赋值高于逗号！" },
        { k: "短路求值", v: "a && b 若 a 为 0 则不再计算 b；a || b 若 a 为非 0 则不再计算 b", tip: "右侧含 ++/--/赋值/函数调用时极易被跳过而不产生副作用。" },
        { k: "逗号表达式", v: "e1, e2, ..., en 从左到右依次求值，整个表达式值为 en", tip: "c = a + 1, b = 2 等价 (c = a + 1), (b = 2)，别漏看外层括号！" },
        { k: "关系运算结合性", v: "关系运算符从左到右结合，a > b > c 等价 (a > b) > c", tip: "C 语言不支持数学连不等式，区间判断必须写 x >= 1 && x <= 5。" },
        { k: "常用位运算技巧", v: "判奇偶 x & 1；消去最低位 1 用 x &= (x - 1)；异或满足 a ^ a = 0、a ^ 0 = a", tip: "统计二进制中 1 的个数常考 x &= (x - 1) 循环。" },
        { k: "无符号整数提升", v: "int 与 unsigned int 混合运算或比较时，int 会先转换为 unsigned int", tip: "负数转 unsigned int 会变成极大的正数（如 -1 变成 UINT_MAX）。" }
      ],
      code: `// 优先级与短路经典片段
int a = 0, b = 1, c = 2;
int r = a++ && ++b || c++; // (a++ && ++b) || c++ -> a=1, b=1, c=3, r=1

// 消除最低位 1（Brian Kernighan 算法）
int count_ones(unsigned int x) {
    int cnt = 0;
    while (x) { x &= (x - 1); cnt++; }
    return cnt;
}`
    },
    {
      id: "c-2",
      title: "指针核心：指针数组、数组指针与 const",
      tag: "必考",
      points: [
        { k: "指针数组 int *p[4]", v: "[] 优先级高于 *，p 是含 4 个元素的数组，每个元素都是 int * 指针", tip: "先结合 [] 说明本质是数组；64 位下 sizeof(p) = 32。" },
        { k: "数组指针 int (*p)[4]", v: "括号强制先结合 *，p 是单个指针，指向含 4 个 int 的一维数组", tip: "p + 1 偏移 4 * sizeof(int) = 16 字节；64 位下 sizeof(p) = 8。" },
        { k: "指针函数 vs 函数指针", v: "int *f(int) 是返回指针的函数；int (*fp)(int) 是指向函数的指针", tip: "同样遵循“() 优先级高于 *”，右左法则读声明。" },
        { k: "const 修饰指针", v: "const int *p（或 int const *p）值不可经 p 改，指针可改；int *const p 指针不可改，值可改", tip: "口诀：左定值（const 在 * 左），右定向（const 在 * 右）。" },
        { k: "二维数组名运算", v: "对 int a[3][4]：a 为 int(*)[4]，a[0] 为 int*，&a 为 int(*)[3][4]", tip: "&a + 1 直接跳过整个二维数组（48 字节）。" },
        { k: "二级指针 char **pp", v: "存放一级指针变量的地址，常用于操作指针数组 char *s[] 或在函数内修改外部指针", tip: "解引用 *pp 得一级指针，**pp 得最终目标字符。" }
      ],
      code: `int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};
int (*rowPtr)[4] = a;   // 数组指针：rowPtr + 1 跳过一整行(16B)
int *arrOfPtr[3];       // 指针数组：存放 3 个 int* 指针

const int *p1 = &a[0][0]; // *p1 只读，p1 可指向别处
int *const p2 = &a[0][0]; // p2 只读，*p2 可修改`
    },
    {
      id: "c-3",
      title: "字符串与数组传参退化（sizeof vs strlen）",
      tag: "必考",
      points: [
        { k: "sizeof 与 strlen 区别", v: "sizeof 是编译期运算符，返回类型/对象总字节数（含末尾 '\\0'）；strlen 是库函数，返回首个 '\\0' 前的字符数", tip: "strlen 参数须以 '\\0' 结尾，否则越界产生未定义行为。" },
        { k: "数组名不退化的 3 种情况", v: "① sizeof(arr)；② &arr；③ 字符串字面量初始化字符数组 char s[] = \"abc\"", tip: "除此以外绝大多数表达式中数组名都会退化为首元素指针。" },
        { k: "函数形参数组退化", v: "void f(int a[10]) 与 void f(int a[]) 完全等价于 void f(int *a)", tip: "函数内 sizeof(a) 得到指针大小（64 位下为 8），而非数组总字节。" },
        { k: "二维数组传参", v: "形参第一维可省略，第二维不可省略，如 void f(int a[][4], int rows)", tip: "编译器必须知道列数才能计算 a[i][j] 的地址偏移。" },
        { k: "字符数组 vs 字符指针", v: "char s[] = \"abc\" 在栈上拷贝 4 字节（可改）；char *p = \"abc\" 指向只读文字常量区（不可写）", tip: "修改 p[0] = 'x' 会引发段错误崩溃。" },
        { k: "转义字符计字节", v: "\\\\、\\n、\\t、\\101（八进制 1~3 位）、\\x41（十六进制）每个均只占 1 字节", tip: "遇到显式 \"\\0\" 时，strlen 在此停止，sizeof 仍计入隐式末尾 '\\0'。" }
      ],
      code: `char s1[] = "ab\\0cd";          // 6 字节: 'a','b','\\0','c','d','\\0'
// sizeof(s1) == 6, strlen(s1) == 2

char s2[] = {'a', 'b', 'c'};    // 3 字节，无 '\\0'，禁止传给 strlen！
char *p = "abc";                // 64 位下 sizeof(p) == 8, strlen(p) == 3

void f(int a[10]) {
    // 64 位下 sizeof(a) == 8（已退化为 int*）
}`
    },
    {
      id: "c-4",
      title: "结构体内存对齐、联合体与大小端",
      tag: "高频易错",
      points: [
        { k: "成员对齐规则", v: "每个成员相对于结构体首地址的偏移量必须是 min(自身对齐值, #pragma pack) 的整数倍", tip: "常见基本类型对齐值等于自身大小：char 1、short 2、int/float 4、double/指针 8。" },
        { k: "整体对齐规则", v: "结构体总大小必须是其所有成员最大基本对齐值（与 pack 取小）的整数倍", tip: "末尾经常需要补 padding 字节，别只算到最后一个成员！" },
        { k: "嵌套结构体对齐", v: "嵌套结构体成员的对齐值等于该嵌套结构体内最大基本成员的对齐值（而非其总大小）", tip: "例：Inner 含 char+double（size 16, align 8），在外层按 8 字节对齐。" },
        { k: "重排省内存策略", v: "把成员按大小降序或升序排列（如 double → int → short → char），可大幅减少内部空洞", tip: "{char, int, char, double} 占 24B；{double, int, char, char} 仅占 16B。" },
        { k: "union 联合体", v: "所有成员共享同一段起始地址内存，总大小 ≥ 最大成员且须补齐到最大基本对齐值的整数倍", tip: "修改一个成员会覆盖其他成员的字节内容。" },
        { k: "大端与小端", v: "小端（x86/ARM 默认）：低有效字节存低地址；大端（网络字节序）：高有效字节存低地址", tip: "0x12345678 小端内存从低到高依次是 78 56 34 12。" }
      ],
      code: `struct S {
    char a;    // [0], 补 [1..3]
    int b;     // [4..7]
    char c;    // [8], 补 [9..15]
    double d;  // [16..23] -> 总大小 24 字节
};

// 经典联合体检测大小端（返回 1 表示小端）
int is_little_endian(void) {
    union { unsigned int x; unsigned char b; } u;
    u.x = 1;
    return u.b == 1;
}`
    },
    {
      id: "c-5",
      title: "预处理宏展开陷阱与存储类（static/extern）",
      tag: "核心公式",
      points: [
        { k: "宏展开本质", v: "#define 仅做编译前的纯文本替换，不做类型检查、不计算参数表达式的值", tip: "参数与整个宏体都必须用括号包严：#define SQ(x) ((x) * (x))。" },
        { k: "宏副作用陷阱", v: "如 #define MAX(a,b) ((a)>(b)?(a):(b))，调用 MAX(i++, j) 会导致 i++ 被执行两次", tip: "优先用 static inline 函数替代复杂带参宏。" },
        { k: "条件编译与头文件守卫", v: "#ifndef XXX_H / #define XXX_H / ... / #endif 可防止同一头文件被重复包含", tip: "#include \"a.h\" 先查当前目录；#include <a.h> 查系统目录。" },
        { k: "static 修饰局部变量", v: "变量存入静态存储区，仅在首次执行时初始化一次，函数返回后值保留（作用域仍限函数内）", tip: "未显式初始化的 static 变量默认自动初始化为 0。" },
        { k: "static 修饰全局变量/函数", v: "限制其链接属性为内部链接，仅当前 .c 源文件可见，避免多文件重名冲突", tip: "不会改变全局变量的生命周期（本来就是全程存在）。" },
        { k: "extern 声明", v: "声明变量或函数定义在其他文件或下文，本身不分配内存（带初始化式除外）", tip: "多文件共享全局变量：某一个 .c 定义，其余用 extern 声明。" }
      ],
      code: `#define BAD_SQ(x)  x * x
#define GOOD_SQ(x) ((x) * (x))
// BAD_SQ(3 + 1) -> 3 + 1 * 3 + 1 == 7
// 10 / BAD_SQ(2) -> 10 / 2 * 2 == 10

int counter(void) {
    static int n = 0; // 只初始化一次
    return ++n;       // 依次返回 1, 2, 3...
}`
    },
    {
      id: "c-6",
      title: "文件 I/O 与动态内存管理",
      tag: "代码模板",
      points: [
        { k: "malloc / calloc / realloc", v: "malloc 不清零；calloc(n, size) 分配并全部置 0；realloc 用于调整已分配块大小", tip: "分配失败均返回 NULL；realloc 失败时原块不释放，须先用临时指针接收。" },
        { k: "free 与野指针防范", v: "释放后指针不会自动变 NULL，必须手动置 p = NULL；严禁重复 free 或访问已释放内存", tip: "野指针来源：① 未初始化；② free 后未置 NULL；③ 返回局部变量地址。" },
        { k: "内存泄漏", v: "动态申请的堆内存未 free 且丢失指针引用，程序结束前该段内存无法再被复用", tip: "成对编写 malloc 与 free，注意异常分支提前 return 前先释放。" },
        { k: "fopen 打开模式", v: "\"r\" 只读（不存在报错）；\"w\" 只写（存在则清空）；\"a\" 追加；加 'b' 表示二进制模式", tip: "Windows 下文本模式会自动转换 \\n 与 \\r\\n，结构体读写必须用 \"rb\"/\"wb\"。" },
        { k: "fread / fwrite 返回值", v: "fread(buf, size, count, fp) 返回成功读取的“数据项个数”（≤ count），而非总字节数", tip: "仅当 size == 1 时返回值才等于读取字节数。" },
        { k: "feof 使用陷阱", v: "feof(fp) 仅在“尝试读到文件末尾之后”才为真，while (!feof(fp)) 会多处理一次末尾", tip: "正确写法：while (fgets(...) != NULL) 或 while ((ch = fgetc(fp)) != EOF)。" }
      ],
      code: `// 安全动态内存 + 文件读取模板
int *arr = (int *)calloc(10, sizeof(int));
if (arr != NULL) {
    // ... 使用 arr ...
    free(arr);
    arr = NULL; // 防悬垂指针
}

FILE *fp = fopen("data.bin", "rb");
if (fp != NULL) {
    int buf[10];
    size_t n = fread(buf, sizeof(int), 10, fp); // n 为读到的 int 个数
    fclose(fp);
}`
    },
    {
      id: "c-7",
      title: "控制流、自增自减、逗号表达式与 switch 穿透陷阱",
      tag: "高频易错",
      points: [
        { k: "switch 穿透与类型限制", v: "switch 表达式只能为整型、字符型或枚举型（不可为浮点或字符串）；case 缺少 break 会顺序穿透执行后续所有分支", tip: "即使 default 写在最前面，未匹配任何 case 时也会从 default 向下继续穿透直到遇到 break！" },
        { k: "continue 在 for 与 while 中的差异", v: "for 循环中 continue 会先执行步进表达式再判条件；while 循环中 continue 直接跳回循环条件判断", tip: "在 while 循环里若把 i++ 写在 continue 之后，一旦触发 continue 就会陷入死循环！" },
        { k: "do-while 与 break 作用范围", v: "do-while 先执行循环体再判断条件，至少执行一次（末尾分号不可漏）；break 仅跳出最内层循环或 switch", tip: "多层循环要一次跳出全部层级，需借助标志变量、函数 return 或受控 goto。" },
        { k: "短路求值与 sizeof 不求值", v: "&& 左为假或 || 左为真时右侧表达式不执行；sizeof(a++) 仅在编译期确定类型字节数，不会执行 a++", tip: "读程序写结果题中，遇到 &&、||、?: 和 sizeof 务必先检查副作用是否真正发生。" },
        { k: "逗号表达式与三目右结合", v: "逗号表达式 (e1, e2, ..., en) 从左到右求值并取 en；条件运算符 ?: 为右结合，a ? b : c ? d : e 等价 a ? b : (c ? d : e)", tip: "逗号优先级最低（低于赋值 =），写赋值语句时务必看清是否有外层括号。" },
        { k: "int 与 unsigned 隐式转换坑", v: "有符号 int 与 unsigned int 混合运算或比较时，int 会先转为 unsigned int；-1 < 1u 结果为 0（假）", tip: "C99 起整数除法向零截断（-7 / 3 == -2），取模结果符号与被除数一致（-7 % 3 == -1）。" }
      ],
      code: `// switch 穿透与 while-continue 经典对照
int k = 5, s = 0;
switch (k) {
    default: s += 1;  // 未匹配任何 case，进入 default
    case 1:  s += 2;  // 穿透执行
    case 2:  s += 4; break; // 穿透执行并跳出 -> s == 7
}

// 无符号比较陷阱（32 位下 -1 转为 4294967295u）
int a = -1;
unsigned int b = 1u;
int cmp = (a < b); // 结果为 0（假）！`
    },
    {
      id: "c-8",
      title: "函数调用栈帧、递归思想与函数指针 / 回调",
      tag: "必考",
      points: [
        { k: "值传递与栈帧生命周期", v: "C 语言参数严格按值传递；想在函数内修改实参须传指针，想修改外部指针变量本身须传二级指针", tip: "函数返回后其栈帧自动销毁，绝不能返回普通局部数组或局部变量的地址。" },
        { k: "递归两大核心要素", v: "① 明确的终止基准条件（Base Case）；② 每次调用必须让问题规模严格向基准条件收敛", tip: "缺少基准条件或递归深度过大（如数万层）会耗尽栈空间，引发栈溢出（Stack Overflow）。" },
        { k: "尾递归与迭代优化", v: "递归调用是函数体最后一步且返回值不再参与其他运算时称为尾递归，可直接改写为 while 循环将额外栈空间降至 O(1)", tip: "斐波那契朴素递归为 O(2^n) 存在大量重复计算，期末编码题宜改用迭代 O(n)。" },
        { k: "函数指针声明与调用", v: "int (*fp)(int, int) 声明指向“返回 int、收两 int”函数的指针；fp = add 与 fp = &add 等价，fp(3,4) 与 (*fp)(3,4) 等价", tip: "别写成 int *fp(int, int)——没有括号时它是一个返回 int* 的函数声明！" },
        { k: "typedef 简化函数指针", v: "typedef int (*CmpFn)(int, int); 后可直接写 CmpFn ops[2] = {add, mul};，清晰定义回调形参或转移表", tip: "复杂声明用 typedef 分步拆解，考试与工程中都更不容易出错。" },
        { k: "qsort 比较器回调函数", v: "int cmp(const void *a, const void *b) 需先强转为具体类型指针再解引用；返回负/0/正分别代表 a<b / a==b / a>b", tip: "整数比较避免直接写 return *pa - *pb（大数相减可能溢出），推荐 return (*pa > *pb) - (*pa < *pb)。" }
      ],
      code: `#include <stdlib.h>

typedef int (*BinOp)(int, int);
int add(int a, int b) { return a + b; }

// qsort 升序比较器（防减法溢出标准写法）
int cmp_int_asc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int apply(int x, int y, BinOp op) { return op(x, y); }`
    },
    {
      id: "c-9",
      title: "字符串标准库与内存操作安全实战",
      tag: "代码模板",
      points: [
        { k: "strlen / strcpy / strncpy", v: "strcpy 拷贝至首个 '\\0' 且不检查目标容量；strncpy(dst, src, n) 最多拷 n 字节，若 src 长度 ≥ n 则不会自动补 '\\0'", tip: "使用 strncpy 后务必手动封口：dst[n - 1] = '\\0'，防止后续打印或 strlen 越界。" },
        { k: "strcmp 与 strncmp 语义", v: "按无符号字符编码逐字节比较：相等返回 0，前者大返回正数，前者小返回负数；禁止用 s1 == s2 判字符串内容相等", tip: "只检查返回值 <0、==0、>0，不要假设一定严格返回 -1 或 +1。" },
        { k: "strcat 与 strstr", v: "strcat 从 dst 的 '\\0' 位置覆盖追加 src；strstr(s, sub) 返回子串 sub 在 s 中首次出现的指针，未找到返回 NULL", tip: "strcat 前需确保 dst 剩余容量 ≥ strlen(src) + 1，防止缓冲区溢出。" },
        { k: "memcpy / memmove / memset", v: "memcpy 禁止源与目标内存重叠；memmove 允许内存重叠且保证拷贝正确；memset 按“字节”填充指定值", tip: "切忌用 memset(arr, 1, sizeof(arr)) 把 int 数组设为 1（实际每个 int 变成 0x01010101）！" },
        { k: "fgets 安全读入整行", v: "fgets(buf, sizeof(buf), stdin) 可读取含空格的一整行并防止溢出，但会把回车符 '\\n' 一并存入 buf", tip: "标准去换行写法：buf[strcspn(buf, \"\\n\")] = '\\0';，空串也安全不越界。" },
        { k: "scanf 缓冲区换行符清理", v: "scanf(\"%d\", &n) 读取数字后把 '\\n' 留在 stdin，紧接着调用 scanf(\"%c\", &ch) 或 fgets 会立即读走该 '\\n'", tip: "读单字符可写 scanf(\" %c\", &ch)（前导空格跳过空白）；或用 while((c=getchar())!='\\n' && c!=EOF); 清空当前行。" }
      ],
      code: `#include <stdio.h>
#include <string.h>

char line[128];
if (fgets(line, sizeof(line), stdin) != NULL) {
    line[strcspn(line, "\\n")] = '\\0'; // 安全剥离末尾换行符
}

// 内存重叠区间搬移：必须用 memmove 而非 memcpy
char buf[16] = "abcdef";
memmove(buf + 2, buf, 4); // buf 变为 "ababcd"`
    },
    {
      id: "c-10",
      title: "枚举、位域、typedef vs #define、多文件链接与经典算法",
      tag: "核心公式",
      points: [
        { k: "enum 枚举与默认递增", v: "枚举首项默认值为 0，后续未显式赋值的成员依次在前一项基础上加 1；枚举常量本质为整型常量", tip: "允许多个枚举成员拥有相同整数值，也允许中途重新指定较小或负数的值。" },
        { k: "结构体位域（Bit-Field）", v: "如 unsigned int a : 3; 仅占 3 个二进制位，赋值超出范围时按低位截断（10 → 10 & 7 = 2）", tip: "位域不能取地址（&f.a 非法），内存位序与跨字节排布依赖编译器实现。" },
        { k: "typedef vs #define 区别", v: "typedef 是编译期类型别名（受作用域限制）；#define 是预处理文本替换（末尾不加分号）", tip: "经典陷阱：typedef int* P; P a, b; 两者皆 int*；而 #define P int*; P c, d; 中 d 是普通 int！" },
        { k: "多文件编译与链接属性", v: "全局变量/函数默认外部链接；加 static 后改为内部链接（仅本 .c 可见）；跨文件共享用 extern 声明且头文件加 #ifndef 守卫", tip: "切忌在 .h 头文件中直接定义非 static 全局变量，否则被多个 .c 包含时链接报重定义错误！" },
        { k: "二分查找与防溢出中点", v: "二分查找要求数组有序，时间复杂度 O(log n)；中点应写 mid = l + (r - l) / 2，避免 l + r 整型溢出", tip: "闭区间 [l, r] 写法循环条件用 while (l <= r)，更新用 l = mid + 1 与 r = mid - 1。" },
        { k: "经典排序复杂度与稳定性", v: "冒泡/插入/选择 O(n²)；归并/堆排 O(n log n)；快排平均 O(n log n) 最坏 O(n²)；稳定排序：冒泡、插入、归并", tip: "不稳定排序口诀“快选希堆”（快速、选择、希尔、堆排序），选择题常直接考察。" }
      ],
      code: `// typedef vs #define 指针声明对比
typedef int* PINT_T;
#define PINT_M int*
PINT_T p1, p2; // p1 和 p2 都是 int*
PINT_M p3, p4; // 展开为 int* p3, p4; -> p4 是普通 int！

// 头文件防重复包含守卫（math_util.h）
#ifndef MATH_UTIL_H
#define MATH_UTIL_H
extern int g_count;      // 声明（不分配内存）
int bin_search(const int a[], int n, int target);
#endif`
    }
  ],
  questions: [
    {
      id: "cq-1",
      chapter: "运算符与短路求值",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 0, b = 1, c = 2;
int r = a++ && ++b || c++;
printf("%d %d %d %d\\n", a, b, c, r);`,
      options: [
        "A. 1 2 3 1",
        "B. 1 1 3 1",
        "C. 1 1 2 0",
        "D. 0 1 3 1"
      ],
      answer: 1,
      explanation: "逻辑与 && 优先级高于逻辑或 ||，表达式等价于 (a++ && ++b) || c++。首先计算 a++，其值为 0，随后 a 自增为 1；由于 && 左值为 0，触发短路，++b 不执行（b 仍为 1），左侧整体结果为 0。接着计算 0 || c++，左值为 0 必须计算右侧 c++，其值为 2（真），随后 c 自增为 3，整个表达式结果为逻辑真 1。故输出 1 1 3 1。"
    },
    {
      id: "cq-2",
      chapter: "运算符优先级",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 1, b = 2, c;
c = a + 1, b = a + 3, a + b;
printf("%d %d %d\\n", a, b, c);`,
      options: [
        "A. 1 4 5",
        "B. 1 2 5",
        "C. 1 4 2",
        "D. 2 4 5"
      ],
      answer: 2,
      explanation: "赋值运算符 = 的优先级高于逗号运算符 ,！因此该语句等价于 (c = a + 1), (b = a + 3), (a + b)。先执行 c = 1 + 1 = 2（a 未变仍为 1），再执行 b = 1 + 3 = 4，最后的 a + b 计算为 5 但未赋给任何变量而被丢弃。故输出 1 4 2。"
    },
    {
      id: "cq-3",
      chapter: "位运算",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 0x5B;
int cnt = 0;
while (x) {
    x &= x - 1;
    cnt++;
}
printf("%d\\n", cnt);`,
      options: [
        "A. 4",
        "B. 5",
        "C. 6",
        "D. 7"
      ],
      answer: 1,
      explanation: "x &= x - 1 每次会将 x 二进制表示中最低位的 1 清零，因此循环次数等于 x 的二进制中 1 的个数。0x5B 转换为二进制是 0101 1011，其中共有 2 + 3 = 5 个 1（依次变为 0x5A、0x58、0x50、0x40、0x00）。故输出 5。"
    },
    {
      id: "cq-4",
      chapter: "位运算与补码",
      difficulty: "难题",
      stem: "假设在 32 位 int / unsigned int 环境下，运行以下 C 语言程序段的输出是？",
      code: `unsigned int a = 6;
int b = -20;
printf("%s\\n", (a + b > 6) ? "YES" : "NO");`,
      options: [
        "A. YES",
        "B. NO",
        "C. 编译报错",
        "D. 结果恒为 0"
      ],
      answer: 0,
      explanation: "在有符号 int 与无符号 unsigned int 混合运算时，int 类型的 b = -20 会先按补码规则转换为 unsigned int，值为 2³² - 20。因此 a + b = 2³² - 14（远大于 6），条件 a + b > 6 恒成立，输出 YES。易错点：按数学直觉误算 6 + (-20) = -14 ≤ 6。"
    },
    {
      id: "cq-5",
      chapter: "运算符优先级",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 4, b = 3, c = 2;
int x = 1 << 2 + 1;
int y = (a > b > c);
printf("%d %d\\n", x, y);`,
      options: [
        "A. 5 1",
        "B. 5 0",
        "C. 8 0",
        "D. 8 1"
      ],
      answer: 2,
      explanation: "加法 + 优先级高于左移 <<，所以 x = 1 << (2 + 1) = 1 << 3 = 8（易错算成 (1<<2)+1 = 5）。关系运算符 > 左结合，所以 y = (4 > 3) > 2 = 1 > 2 = 0（易错当成数学连不等式 4 > 3 > 2 得 1）。故输出 8 0。"
    },
    {
      id: "cq-6",
      chapter: "指针核心",
      difficulty: "基础",
      stem: "关于声明 int *p[4]; 与 int (*q)[4];，下列说法正确的是？",
      code: "",
      options: [
        "A. p 是数组指针，指向含 4 个 int 的数组；q 是指针数组，含 4 个 int* 指针",
        "B. p 是指针数组，含 4 个 int* 指针；q 是数组指针，指向含 4 个 int 的数组",
        "C. 在 64 位系统（指针 8B、int 4B）下，sizeof(p) == 8，sizeof(q) == 32",
        "D. 两者含义完全等价，只是括号书写习惯不同"
      ],
      answer: 1,
      explanation: "下标运算符 [] 优先级高于解引用 *。因此 int *p[4] 先与 [4] 结合，是含 4 个 int* 元素的指针数组（64 位下占 4×8 = 32B）；int (*q)[4] 用括号强制先与 * 结合，是指向含 4 个 int 的一维数组的指针（64 位下占 8B）。选项 C 恰好把大小写反。"
    },
    {
      id: "cq-7",
      chapter: "指针与 const",
      difficulty: "中等",
      stem: "给定如下声明，下列哪一条语句会导致编译错误？",
      code: `int a = 10, b = 20;
const int *p1 = &a;
int *const p2 = &a;`,
      options: [
        "A. p1 = &b;",
        "B. a = 30;",
        "C. *p2 = 30;",
        "D. *p1 = 30;"
      ],
      answer: 3,
      explanation: "口诀“左定值、右定向”：const int *p1 中 const 在 * 左侧，修饰 *p1，表示不能通过 p1 修改所指向的值（故 *p1 = 30 编译报错），但 p1 本身可改指 &b；int *const p2 中 const 在 * 右侧，修饰 p2 本身，p2 不能再指向别处，但 *p2 可修改；a 本身不是 const，直接赋值 a = 30 合法。"
    },
    {
      id: "cq-8",
      chapter: "指针与二维数组",
      difficulty: "难题",
      stem: "在常见编译器环境下，运行以下 C 语言程序段，输出结果是？",
      code: `int a[3][4] = {
    {1, 2, 3, 4},
    {5, 6, 7, 8},
    {9, 10, 11, 12}
};
int *p = (int *)(&a + 1);
printf("%d %d\\n", *(a[1] + 2), *(p - 2));`,
      options: [
        "A. 6 11",
        "B. 7 12",
        "C. 7 10",
        "D. 7 11"
      ],
      answer: 3,
      explanation: "a[1] 退化为第 1 行首元素地址（指向 5），a[1] + 2 指向 7，故 *(a[1] + 2) = 7。&a 的类型为 int (*)[3][4]（指向整个二维数组），&a + 1 跳过全部 12 个 int，指向数组末尾之后一个位置；强转为 int* 后，p - 1 指向末尾元素 12，p - 2 指向 11。故输出 7 11。"
    },
    {
      id: "cq-9",
      chapter: "二级指针与指针数组",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char *s[] = {"NCU", "SE", "2026", "C"};
char **p[] = {s + 3, s + 2, s + 1, s};
char ***pp = p;
printf("%s ", **++pp);
printf("%s\\n", *--*++pp + 1);`,
      options: [
        "A. 2026 CU",
        "B. 2026 NCU",
        "C. SE CU",
        "D. 2026 E"
      ],
      answer: 0,
      explanation: "初始 pp 指向 p[0]（值为 s+3）。第一句 ++pp 使 pp 指向 p[1]（值为 s+2），**pp 即 *(s+2) = s[2] = \"2026\"。第二句中前缀 ++、-- 与 * 均为右结合：++pp 使 pp 指向 p[2]（存有 s+1），*pp 取到 p[2] 本身，--*pp 将 p[2] 改为 s+0（即 s），再解引用得 s[0] = \"NCU\"，最后 + 1 跳过首字符 'N' 得到 \"CU\"。故输出 2026 CU。"
    },
    {
      id: "cq-10",
      chapter: "数组传参退化",
      difficulty: "基础",
      stem: "在 64 位系统（int 占 4 字节，指针占 8 字节）下，运行以下程序的输出是？",
      code: `void func(int arr[10]) {
    printf("%zu ", sizeof(arr));
}
int main(void) {
    int a[10] = {0};
    printf("%zu ", sizeof(a));
    func(a);
    return 0;
}`,
      options: [
        "A. 40 40",
        "B. 40 8",
        "C. 8 8",
        "D. 10 8"
      ],
      answer: 1,
      explanation: "在 main 中 a 是真实数组，sizeof(a) 不触发退化，结果为 10 × 4 = 40；而在函数形参中 int arr[10] 会自动退化为 int *arr，因此 func 内 sizeof(arr) 计算的是指针大小，在 64 位系统下为 8。故输出 40 8。"
    },
    {
      id: "cq-11",
      chapter: "sizeof 与 strlen",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s1[] = "ab\\0cd";
char s2[] = {'a', 'b', 'c', '\\0'};
printf("%zu %zu %zu\\n", sizeof(s1), strlen(s1), sizeof(s2));`,
      options: [
        "A. 5 2 4",
        "B. 6 5 3",
        "C. 6 2 4",
        "D. 5 2 3"
      ],
      answer: 2,
      explanation: "s1 在内存中的字符为 'a'、'b'、'\\0'、'c'、'd'、'\\0' 共 6 字节，因此 sizeof(s1) = 6；strlen 遇到首个 '\\0' 立即停止计数，因此 strlen(s1) = 2；s2 含 4 个显式字符元素，sizeof(s2) = 4。故输出 6 2 4。"
    },
    {
      id: "cq-12",
      chapter: "转义字符与字符串长度",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[] = "\\\\t\\101\\n\\0";
printf("%zu %zu\\n", strlen(s), sizeof(s));`,
      options: [
        "A. 4 6",
        "B. 4 5",
        "C. 5 6",
        "D. 7 8"
      ],
      answer: 0,
      explanation: "逐个拆解转义字符：\\\\（反斜杠，1B）、t（1B）、\\101（八进制转义字符 'A'，1B）、\\n（换行，1B）、\\0（显式空字符，1B），再加字符串字面量隐式末尾的 '\\0'（1B）。所以数组总长度 sizeof(s) = 6，strlen 遇到第 5 个字节处的 '\\0' 停止，结果为 4。故输出 4 6。"
    },
    {
      id: "cq-13",
      chapter: "数组退化与 &a",
      difficulty: "中等",
      stem: "在 64 位系统（int 占 4 字节，指针占 8 字节）下，运行以下程序段的输出是？",
      code: `int a[5] = {1, 2, 3, 4, 5};
printf("%zu %zu\\n", sizeof(a + 0), sizeof(&a));`,
      options: [
        "A. 20 20",
        "B. 20 8",
        "C. 8 20",
        "D. 8 8"
      ],
      answer: 3,
      explanation: "数组名只有直接作为 sizeof(a) 或 &a 操作数时才不退化。a + 0 参与了加法运算，a 退化为 int*，所以 sizeof(a + 0) 为指针大小 8；&a 虽然不退化，但它表示“指向整个数组的指针”，类型是 int (*)[5]，本质仍是指针，64 位下 sizeof(&a) 同样是 8。故输出 8 8。"
    },
    {
      id: "cq-14",
      chapter: "结构体内存对齐",
      difficulty: "中等",
      stem: "在 64 位常见系统（默认对齐，char 1B、int 4B、double 8B）下，sizeof(struct S) 的值为？",
      code: `struct S {
    char a;
    int b;
    char c;
    double d;
};`,
      options: [
        "A. 14",
        "B. 24",
        "C. 16",
        "D. 20"
      ],
      answer: 1,
      explanation: "逐成员计算偏移：a 占 [0]；b 需 4 字节对齐，补 [1..3]，b 占 [4..7]；c 占 [8]；d 需 8 字节对齐，补 [9..15]，d 占 [16..23]。当前总长 24，且为最大对齐值 8 的整数倍，故 sizeof(struct S) = 24。提示：若重排为 d, b, a, c，可压缩至 16 字节。"
    },
    {
      id: "cq-15",
      chapter: "嵌套结构体对齐",
      difficulty: "难题",
      stem: "在 64 位常见系统（默认对齐，char 1B、short 2B、double 8B）下，sizeof(struct Outer) 的值为？",
      code: `struct Inner {
    char c;
    double d;
};
struct Outer {
    short s;
    struct Inner in;
    char tail;
};`,
      options: [
        "A. 19",
        "B. 24",
        "C. 32",
        "D. 26"
      ],
      answer: 2,
      explanation: "先算 Inner：c 占 [0]，补 [1..7]，d 占 [8..15]，故 Inner 大小为 16、最大基本对齐值为 8。再算 Outer：s 占 [0..1]；in 按 8 字节对齐，补 [2..7]，in 占 [8..23]；tail 占 [24]。Outer 最大对齐值为 max(2, 8, 1) = 8，总长 25 向上取 8 的倍数得 32。"
    },
    {
      id: "cq-16",
      chapter: "联合体与大小端",
      difficulty: "中等",
      stem: "在小端模式（如常见 x86-64 环境，unsigned int 占 4B）下，运行以下程序的输出是？",
      code: `union U {
    unsigned int x;
    unsigned char bytes[4];
};
int main(void) {
    union U u;
    u.x = 0x12345678;
    printf("%02x %02x\\n", u.bytes[0], u.bytes[3]);
    return 0;
}`,
      options: [
        "A. 78 12",
        "B. 12 78",
        "C. 78 56",
        "D. 56 12"
      ],
      answer: 0,
      explanation: "联合体所有成员共享起始地址。小端模式将最低有效字节存放在最低地址处，因此 0x12345678 在内存中的布局依次为 bytes[0]=0x78、bytes[1]=0x56、bytes[2]=0x34、bytes[3]=0x12。故输出 78 12（大端模式才会输出 12 78）。"
    },
    {
      id: "cq-17",
      chapter: "预处理宏展开陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define SQ(x) x * x
int main(void) {
    int a = 3;
    printf("%d %d\\n", SQ(a + 1), 10 / SQ(2));
    return 0;
}`,
      options: [
        "A. 16 2",
        "B. 16 10",
        "C. 7 2",
        "D. 7 10"
      ],
      answer: 3,
      explanation: "宏只做原样文本替换：SQ(a + 1) 展开为 a + 1 * a + 1 = 3 + 3 + 1 = 7；10 / SQ(2) 展开为 10 / 2 * 2，由于 / 与 * 同级且左结合，等价于 (10 / 2) * 2 = 10。正确写法必须内外都加括号：#define SQ(x) ((x) * (x))。"
    },
    {
      id: "cq-18",
      chapter: "存储类 static 与作用域",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int f(int x) {
    static int s = 1;
    int t = 1;
    s += x;
    t += x;
    return s + t;
}
int main(void) {
    int r1 = f(2);
    int r2 = f(3);
    printf("%d %d\\n", r1, r2);
    return 0;
}`,
      options: [
        "A. 6 8",
        "B. 6 12",
        "C. 6 10",
        "D. 4 10"
      ],
      answer: 2,
      explanation: "static 局部变量 s 仅在首次调用时初始化为 1，之后值会跨调用保留；普通局部变量 t 每次调用都重新初始化为 1。第 1 次 f(2)：s = 1+2 = 3，t = 1+2 = 3，返回 6；第 2 次 f(3)：s = 3+3 = 6，t = 1+3 = 4，返回 10。故输出 6 10。"
    },
    {
      id: "cq-19",
      chapter: "动态内存管理",
      difficulty: "基础",
      stem: "关于 C 语言动态内存管理函数与指针安全，下列说法正确的是？",
      code: "",
      options: [
        "A. calloc(n, size) 分配 n × size 字节的内存并自动全部初始化为 0",
        "B. malloc(n) 申请到的内存内容自动初始化为全 0",
        "C. 执行 free(p) 后，指针变量 p 会自动被置为 NULL",
        "D. 函数可以安全地返回其内部普通局部数组的地址供主调函数长期访问"
      ],
      answer: 0,
      explanation: "calloc 会将分配的整块内存清零，A 正确。malloc 不做初始化（残留随机垃圾值），B 错；free(p) 仅归还堆内存，不会修改 p 本身的值，必须手动置 p = NULL 防止野指针，C 错；普通局部数组位于栈区，函数返回后生命周期结束，返回其地址属于悬垂指针/未定义行为，D 错。"
    },
    {
      id: "cq-20",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "关于 C 语言标准库文件 I/O 操作，下列说法错误的是？",
      code: "",
      options: [
        "A. 以 \"w\" 模式打开一个已存在的文本文件时，会先清空原有内容",
        "B. fopen 打开文件失败时返回 NULL，后续读写前必须先判空",
        "C. 使用 while (!feof(fp)) 先判再读，往往会导致文件末尾多处理一次",
        "D. fread(buf, size, count, fp) 的返回值一定是本次实际读取的总字节数"
      ],
      answer: 3,
      explanation: "fread(buf, size, count, fp) 的返回值是成功读取的“数据项个数”（每个数据项大小为 size 字节），而不是总字节数；仅当 size == 1 时才与字节数相等。其余 A、B、C 三项均为文件 I/O 的经典正确结论。"
    },
    {
      id: "cq-21",
      chapter: "标识符与关键字",
      difficulty: "基础",
      stem: "在标准 C 语言中，下列全部属于合法用户标识符的一组是？",
      code: "",
      options: [
        "A. _sum、auto_1、2nd_val",
        "B. int、max_n、data$1",
        "C. _0、Int、sum_2026",
        "D. for、a-b、_flag"
      ],
      answer: 2,
      explanation: "C 语言标识符只能由字母、数字和下划线组成，且不能以数字开头、不能与关键字重名。A 中 2nd_val 以数字开头非法；B 中 int 是关键字且标准 C 不允许 $；D 中 for 是关键字且减号 - 非法；C 中 _0、Int（C 区分大小写，Int 不是关键字 int）、sum_2026 全部合法。"
    },
    {
      id: "cq-22",
      chapter: "整型溢出与无符号比较",
      difficulty: "中等",
      stem: "在 32 位 int / unsigned int 环境下，运行以下 C 语言程序段的输出是？",
      code: `int a = -1;
unsigned int b = 1u;
printf("%d %d\\n", a < b, a > b);`,
      options: [
        "A. 1 0",
        "B. 0 1",
        "C. 0 0",
        "D. 1 1"
      ],
      answer: 1,
      explanation: "当有符号 int 与无符号 unsigned int 比较时，按通常算术转换规则，int 类型的 a = -1 会先转换为 unsigned int，其补码对应无符号值 4294967295u（即 UINT_MAX），显然大于 1u。因此 a < b 为假（0），a > b 为真（1），输出 0 1。"
    },
    {
      id: "cq-23",
      chapter: "switch 穿透陷阱",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 2, y = 0;
switch (x) {
    case 1: y += 1;
    case 2: y += 2;
    case 3: y += 3; break;
    default: y += 10;
}
printf("%d\\n", y);`,
      options: [
        "A. 5",
        "B. 2",
        "C. 15",
        "D. 6"
      ],
      answer: 0,
      explanation: "x == 2 命中 case 2，执行 y += 2（y 变为 2）。由于 case 2 末尾缺少 break，控制流直接穿透进入 case 3，执行 y += 3（y 变为 5），随后遇到 break 跳出 switch，不执行 default。故输出 5。"
    },
    {
      id: "cq-24",
      chapter: "switch 与 default 穿透",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int k = 5, s = 0;
switch (k) {
    default: s += 1;
    case 1: s += 2;
    case 2: s += 4; break;
    case 3: s += 8;
}
printf("%d\\n", s);`,
      options: [
        "A. 1",
        "B. 3",
        "C. 15",
        "D. 7"
      ],
      answer: 3,
      explanation: "default 可以放在 switch 的任意位置。k = 5 与所有 case 标签都不匹配，因此跳转到 default 执行 s += 1（s=1）；因无 break，继续向下穿透执行 case 1（s=3）与 case 2（s=7），遇 break 跳出。故输出 7。"
    },
    {
      id: "cq-25",
      chapter: "循环控制与 continue/break",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int i = 0, s = 0;
while (i < 5) {
    i++;
    if (i == 3) continue;
    if (i == 5) break;
    s += i;
}
printf("%d %d\\n", i, s);`,
      options: [
        "A. 4 7",
        "B. 5 10",
        "C. 5 7",
        "D. 5 12"
      ],
      answer: 2,
      explanation: "逐轮追踪：i=1 时 s=1；i=2 时 s=3；i=3 时触发 continue 跳过累加；i=4 时 s=3+4=7；i=5 时触发 break 立即终止循环（不再累加 5）。循环结束时 i=5、s=7，故输出 5 7。"
    },
    {
      id: "cq-26",
      chapter: "do-while 循环执行次数",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 1, cnt = 0;
do {
    x *= 2;
    cnt++;
} while (x < 10);
printf("%d %d\\n", x, cnt);`,
      options: [
        "A. 8 3",
        "B. 16 4",
        "C. 16 3",
        "D. 32 5"
      ],
      answer: 1,
      explanation: "do-while 先执行循环体再检查条件：第 1 次 x=2, cnt=1（2<10 成立）；第 2 次 x=4, cnt=2（4<10 成立）；第 3 次 x=8, cnt=3（8<10 成立）；第 4 次 x=16, cnt=4（16<10 为假，退出）。故输出 16 4。"
    },
    {
      id: "cq-27",
      chapter: "for 与 while 的 continue 差异",
      difficulty: "中等",
      stem: "比较以下两段循环代码，关于它们的运行情况，说法正确的是？",
      code: `// 代码段 1
for (int i = 0; i < 5; i++) {
    if (i == 2) continue;
}
// 代码段 2
int j = 0;
while (j < 5) {
    if (j == 2) continue;
    j++;
}`,
      options: [
        "A. 代码段 1 正常结束，代码段 2 在 j == 2 时陷入死循环",
        "B. 两段代码均正常结束，且循环体执行次数完全相同",
        "C. 两段代码都会在循环变量等于 2 时陷入死循环",
        "D. 代码段 1 陷入死循环，代码段 2 正常结束"
      ],
      answer: 0,
      explanation: "for 循环中执行 continue 后仍会执行步进表达式 i++，所以 i 会从 2 变为 3 并正常结束；而 while 循环中 continue 直接跳回条件判断 j < 5，跳过了循环体末尾的 j++，导致 j 永远停留在 2，形成死循环。"
    },
    {
      id: "cq-28",
      chapter: "三目运算符与逗号表达式",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 1, b = 2, c = 3;
int x = a > b ? a : b > c ? b : c;
int y = (a += 2, b += a, a + b);
printf("%d %d\\n", x, y);`,
      options: [
        "A. 2 8",
        "B. 3 5",
        "C. 2 5",
        "D. 3 8"
      ],
      answer: 3,
      explanation: "三目运算符 ?: 具有右结合性，故 x 等价于 a > b ? a : (b > c ? b : c)。因 1>2 为假、2>3 为假，得 x = c = 3。逗号表达式加了外层括号，按从左到右依次求值：a 变为 3，b 变为 2+3=5，最右表达式 a + b 为 8 并赋给 y。故输出 3 8。"
    },
    {
      id: "cq-29",
      chapter: "整除截断与取模符号",
      difficulty: "基础",
      stem: "在 C99 及以上标准中，运行以下程序段的输出结果是？",
      code: `printf("%d %d %d\\n", -7 / 3, -7 % 3, 7 % -3);`,
      options: [
        "A. -3 2 -2",
        "B. -2 -1 1",
        "C. -2 1 -1",
        "D. -2 -1 -1"
      ],
      answer: 1,
      explanation: "C99/C11 规定整数除法采用向零截断，故 -7 / 3 = -2；取模运算满足 (a / b) * b + (a % b) == a，余数符号始终与被除数（左操作数）一致，因此 -7 % 3 = -1，7 % -3 = 1。故输出 -2 -1 1。"
    },
    {
      id: "cq-30",
      chapter: "sizeof 编译期特性",
      difficulty: "中等",
      stem: "在 int 占 4 字节的系统中，运行以下 C 语言程序段的输出是？",
      code: `int a = 5;
size_t sz = sizeof(a++);
printf("%zu %d\\n", sz, a);`,
      options: [
        "A. 4 5",
        "B. 4 6",
        "C. 8 5",
        "D. 8 6"
      ],
      answer: 0,
      explanation: "对于非变长数组（VLA）表达式，sizeof 在编译期仅根据操作数的类型计算字节数，完全不会对操作数求值。因此 sizeof(a++) 得到 sizeof(int) = 4，且自增副作用 a++ 根本不会执行，a 仍保持为 5。故输出 4 5。"
    },
    {
      id: "cq-31",
      chapter: "函数递归输出跟踪",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void print_bin(int n) {
    if (n > 1) print_bin(n / 2);
    printf("%d", n % 2);
}
int main(void) {
    print_bin(13);
    return 0;
}`,
      options: [
        "A. 1011",
        "B. 1110",
        "C. 1101",
        "D. 1100"
      ],
      answer: 2,
      explanation: "递归调用在 printf 之前，属于“先递进再回溯打印”：依次压栈 n=13 → 6 → 3 → 1。到达基准 n=1 时先打印 1%2=1，随后逐层回溯依次打印 3%2=1、6%2=0、13%2=1，即正序输出 13 的二进制表示 1101。"
    },
    {
      id: "cq-32",
      chapter: "函数递归返回值跟踪",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int fun(int n) {
    if (n <= 1) return 1;
    return n + fun(n - 2);
}
int main(void) {
    printf("%d\\n", fun(6));
    return 0;
}`,
      options: [
        "A. 12",
        "B. 15",
        "C. 11",
        "D. 13"
      ],
      answer: 3,
      explanation: "逐层展开递归：fun(6) = 6 + fun(4) = 6 + 4 + fun(2) = 6 + 4 + 2 + fun(0)。当 n = 0 时满足 n <= 1，返回基准值 1（注意不是返回 0！）。最终结果为 6 + 4 + 2 + 1 = 13。"
    },
    {
      id: "cq-33",
      chapter: "值传递 vs 地址传递",
      difficulty: "基础",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void f1(int x, int *y) {
    x += 10;
    *y += 10;
}
int main(void) {
    int a = 3, b = 4;
    f1(a, &b);
    printf("%d %d\\n", a, b);
    return 0;
}`,
      options: [
        "A. 3 14",
        "B. 13 14",
        "C. 13 4",
        "D. 3 4"
      ],
      answer: 0,
      explanation: "实参 a 按值传递给形参 x，修改 x 仅影响函数内副本，main 中的 a 仍为 3；实参 &b 将变量 b 的地址传给指针 y，通过解引用 *y += 10 直接改写了主调函数中的 b，使其变为 14。故输出 3 14。"
    },
    {
      id: "cq-34",
      chapter: "指针形参值传递陷阱",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void swap_ptr(int *p, int *q) {
    int *t = p; p = q; q = t;
}
int main(void) {
    int a = 10, b = 20;
    int *pa = &a, *pb = &b;
    swap_ptr(pa, pb);
    printf("%d %d\\n", *pa, *pb);
    return 0;
}`,
      options: [
        "A. 20 10",
        "B. 10 20",
        "C. 10 10",
        "D. 运行期段错误崩溃"
      ],
      answer: 1,
      explanation: "C 语言中指针变量作为实参时同样是值传递：swap_ptr 仅交换了形参副本 p 与 q 的指向，既没有修改 *p/*q 所指整数的值，也没有改变主调函数中 pa、pb 的指向（想交换外部指针本身需传二级指针 int **）。因此 *pa 仍为 10，*pb 仍为 20。"
    },
    {
      id: "cq-35",
      chapter: "函数指针语法",
      difficulty: "中等",
      stem: "要声明一个指针 fp，使其指向返回值为 int、接受两个 int 形参的函数，下列声明完全正确的是？",
      code: "",
      options: [
        "A. int *fp(int, int);",
        "B. int (*fp)[int, int];",
        "C. int (*fp)(int, int);",
        "D. int *(fp)(int, int);"
      ],
      answer: 2,
      explanation: "函数调用符 () 优先级高于 *，必须使用括号将 *fp 括起来表示 fp 首先是一个指针，再与参数列表 (int, int) 结合，最终返回 int，即 int (*fp)(int, int)。A 和 D 均声明了返回值为 int* 的函数；B 语法非法。"
    },
    {
      id: "cq-36",
      chapter: "函数指针与回调",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int calc(int x, int y, int (*op)(int, int)) {
    return op(x, y);
}
int main(void) {
    printf("%d %d\\n", calc(3, 4, add), calc(3, 4, mul));
    return 0;
}`,
      options: [
        "A. 7 12",
        "B. 12 7",
        "C. 7 7",
        "D. 编译报错，调用处必须写成 (*op)(x, y)"
      ],
      answer: 0,
      explanation: "函数名作为实参会自动退化为函数指针，且通过函数指针调用函数时 op(x, y) 与 (*op)(x, y) 在标准 C 中完全等价。因此 calc(3, 4, add) 返回 7，calc(3, 4, mul) 返回 12，输出 7 12。"
    },
    {
      id: "cq-37",
      chapter: "字符串常量不可修改",
      difficulty: "基础",
      stem: "下列关于字符数组与字符串字面量的代码片段中，存在未定义行为（运行期极易触发段错误崩溃）的是？",
      code: "",
      options: [
        "A. char s[] = \"hello\"; s[0] = 'H';",
        "B. const char *p = \"hello\"; printf(\"%c\", p[0]);",
        "C. char s[10]; strcpy(s, \"hello\");",
        "D. char *p = \"hello\"; p[0] = 'H';"
      ],
      answer: 3,
      explanation: "字符串字面量 \"hello\" 通常存放在只读文字常量区（.rodata）。D 中指针 p 直接指向该只读区，执行 p[0] = 'H' 试图修改只读内存，属于未定义行为且运行期通常会触发段错误（Segmentation Fault）。A 和 C 修改的是栈上可写数组，B 仅只读访问，均安全合法。"
    },
    {
      id: "cq-38",
      chapter: "字符串比较 strcmp",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char a[] = "apple";
char b[] = "apple";
int r1 = (a == b);
int r2 = (strcmp(a, b) == 0);
printf("%d %d\\n", r1, r2);`,
      options: [
        "A. 1 1",
        "B. 0 1",
        "C. 0 0",
        "D. 1 0"
      ],
      answer: 1,
      explanation: "a 和 b 是栈上两个相互独立的字符数组，表达式 a == b 比较的是两数组首元素的内存地址而非内容，地址必然不同，故 r1 = 0；strcmp(a, b) 逐字符比较内容，相等时返回 0，因此 strcmp(a, b) == 0 为真（r2 = 1）。故输出 0 1。"
    },
    {
      id: "cq-39",
      chapter: "标准库 strcat 与 strcpy",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[20] = "C";
strcat(s, "2026");
strcpy(s + 1, "++");
printf("%s %zu\\n", s, strlen(s));`,
      options: [
        "A. C++26 5",
        "B. C++026 6",
        "C. C++ 3",
        "D. ++ 2"
      ],
      answer: 2,
      explanation: "strcat(s, \"2026\") 后 s 为 \"C2026\"。接着 strcpy(s + 1, \"++\") 从下标 1 处写入 '+'、'+' 和结束符 '\\0'，原下标 3 处的 '2' 被 '\\0' 覆盖！因此 s 截断为 \"C++\"，strlen(s) 为 3。故输出 C++ 3。"
    },
    {
      id: "cq-40",
      chapter: "内存拷贝 memmove vs memcpy",
      difficulty: "中等",
      stem: "当需要将同一数组内重叠的字节区间向高地址搬移（例如将 buf[0..4] 复制到 buf[2..6]）时，下列标准库函数中唯一保证行为安全且定义良好的是？",
      code: "",
      options: [
        "A. memmove(buf + 2, buf, 5);",
        "B. memcpy(buf + 2, buf, 5);",
        "C. strcpy(buf + 2, buf);",
        "D. strcat(buf + 2, buf);"
      ],
      answer: 0,
      explanation: "C 标准明确规定：memcpy、strcpy、strcat 的源区间与目标区间若存在内存重叠，均属于未定义行为（从前往后拷贝会提前覆盖尚未读取的数据）；只有 memmove 专门处理了重叠情形（当目标在高地址时从后往前拷贝），保证结果严格正确。"
    },
    {
      id: "cq-41",
      chapter: "typedef vs #define 差异",
      difficulty: "难题",
      stem: "给定以下定义，关于变量 a、b、c、d 的类型，说法完全正确的是？",
      code: `typedef int* PINT_T;
#define PINT_M int*

PINT_T a, b;
PINT_M c, d;`,
      options: [
        "A. a、b、c、d 全都是 int* 指针类型",
        "B. a、b、c 都是 int* 指针类型，而 d 是普通 int 类型",
        "C. a、c 是 int* 指针类型，b、d 是普通 int 类型",
        "D. typedef 声明指针别名会触发编译错误，只有 #define 合法"
      ],
      answer: 1,
      explanation: "typedef 定义的是完整类型别名，因此 PINT_T a, b; 中 a 和 b 均为 int*；而 #define 仅做纯文本替换，PINT_M c, d; 展开后为 int* c, d;，在 C 语法中 * 只绑定紧随其后的标识符 c，故 c 为 int* 而 d 为普通 int！"
    },
    {
      id: "cq-42",
      chapter: "枚举类型与递增规则",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `enum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK };
printf("%d %d %d\\n", RED, BLUE, BLACK);`,
      options: [
        "A. 1 6 3",
        "B. 0 2 3",
        "C. 0 6 7",
        "D. 0 6 3"
      ],
      answer: 3,
      explanation: "枚举首项默认值为 0（RED = 0）；GREEN 显式赋值为 5，紧随其后的 BLUE 自动加 1 为 6；YELLOW 显式赋值为 2，紧随其后的 BLACK 自动加 1 为 3。故输出 0 6 3。"
    },
    {
      id: "cq-43",
      chapter: "结构体位域",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `struct Flags {
    unsigned int a : 3;
    unsigned int b : 2;
};
struct Flags f = {0};
f.a = 10;
f.b = 5;
printf("%u %u\\n", f.a, f.b);`,
      options: [
        "A. 10 5",
        "B. 7 3",
        "C. 2 1",
        "D. 2 3"
      ],
      answer: 2,
      explanation: "无符号位域赋值超过其位宽时按模 2^w 截断（保留低 w 位）。a 宽 3 位（范围 0~7）：10 的二进制为 1010，截断低 3 位得 010 即 2；b 宽 2 位（范围 0~3）：5 的二进制为 101，截断低 2 位得 01 即 1。故输出 2 1。"
    },
    {
      id: "cq-44",
      chapter: "多文件编译链接",
      difficulty: "中等",
      stem: "在多文件 C 语言工程（包含 a.c 与 b.c）中，关于全局变量与函数的 static / extern 链接属性，下列说法正确的是？",
      code: "",
      options: [
        "A. 在 a.c 中定义 static int g = 1;，则 b.c 即使写 extern int g; 也无法链接访问到它",
        "B. 在头文件中直接写 int g = 0; 并被 a.c 和 b.c 同时 #include，链接时不会产生重定义错误",
        "C. static 修饰全局变量会将其生命周期缩短为仅在某个函数执行期间有效",
        "D. extern int g; 语句一定会强制在当前目标文件中新分配一块 4 字节的内存空间"
      ],
      answer: 0,
      explanation: "static 修饰全局变量或函数会将其链接属性改为内部链接，仅在定义它的翻译单元（a.c）内可见，外部文件即使写 extern 也无法链接，A 正确。B 会导致多目标文件重定义符号链接报错；C 错在全局变量生命周期始终贯穿整个程序运行期；D 错在无初始化式的 extern 声明不分配内存。"
    },
    {
      id: "cq-45",
      chapter: "动态内存 realloc 陷阱",
      difficulty: "中等",
      stem: "使用 realloc 为已分配的堆内存指针 p 扩容时，下列哪种写法最安全且能避免扩容失败时的内存泄漏？",
      code: "",
      options: [
        "A. p = (int *)realloc(p, new_size);",
        "B. int *tmp = (int *)realloc(p, new_size); if (tmp != NULL) p = tmp;",
        "C. free(p); p = (int *)realloc(p, new_size);",
        "D. realloc(p, new_size);（无需接收返回值，总是在原址扩容）"
      ],
      answer: 1,
      explanation: "realloc 失败时会返回 NULL，但原来的内存块并不会被自动释放！若写成 A（直接覆盖 p），一旦扩容失败 p 变为 NULL，原内存地址永久丢失导致内存泄漏；B 先用临时指针 tmp 接收，非空再更新 p，失败时仍保有原 p 可继续处理或释放。C 访问已释放指针属未定义行为；D 错误，realloc 可能异地搬迁返回新地址。"
    },
    {
      id: "cq-46",
      chapter: "文件定位 fseek 与 ftell",
      difficulty: "中等",
      stem: "已以二进制只读模式 \"rb\" 成功打开一个非空文件 fp，执行以下两行代码后，len 表示的含义是？",
      code: `fseek(fp, 0, SEEK_END);
long len = ftell(fp);`,
      options: [
        "A. 文件的总行数",
        "B. 文件末尾字符的 ASCII 码值",
        "C. 当前文件缓冲区的剩余字节数",
        "D. 该文件的总字节数（同时文件位置指示器已移至文件末尾）"
      ],
      answer: 3,
      explanation: "fseek(fp, 0, SEEK_END) 将文件位置指示器移动到距文件末尾偏移 0 字节处，随后 ftell(fp) 返回当前位置距文件开头的字节偏移量，在二进制模式下恰好等于文件的总字节数。注意之后若要从头读取，需调用 rewind(fp) 或 fseek(fp, 0, SEEK_SET)。"
    },
    {
      id: "cq-47",
      chapter: "二进制文件读写与 rewind",
      difficulty: "中等",
      stem: "以 \"wb+\" 模式成功打开文件 fp 后，运行以下程序段的输出结果是？",
      code: `int out[3] = {10, 20, 30}, in[3] = {0};
fwrite(out, sizeof(int), 3, fp);
rewind(fp);
size_t n = fread(in, sizeof(int), 2, fp);
printf("%zu %d %d\\n", n, in[1], in[2]);`,
      options: [
        "A. 8 20 0",
        "B. 2 20 30",
        "C. 2 20 0",
        "D. 3 20 30"
      ],
      answer: 2,
      explanation: "fwrite 写入 3 个 int（10、20、30）后位置指示器在末尾；rewind(fp) 将其重置回文件开头；随后 fread 仅读取 2 个 int，故返回值 n = 2（数据项个数，而非 8 字节），并填充 in[0]=10、in[1]=20，而 in[2] 未被覆盖仍保持初始化值 0。故输出 2 20 0。"
    },
    {
      id: "cq-48",
      chapter: "指针算术与元素偏移",
      difficulty: "基础",
      stem: "在 64 位系统（int 占 4 字节）下，运行以下 C 语言程序段的输出结果是？",
      code: `int a[6] = {10, 20, 30, 40, 50, 60};
int *p1 = &a[1];
int *p2 = &a[5];
printf("%td %d\\n", p2 - p1, *(p2 - 2));`,
      options: [
        "A. 4 40",
        "B. 16 40",
        "C. 4 30",
        "D. 16 50"
      ],
      answer: 0,
      explanation: "指向同一数组元素的两个同类型指针相减，结果是两元素之间的“下标元素个数差”而非字节差，故 p2 - p1 = 5 - 1 = 4（不是 16）；p2 - 2 向前退 2 个 int 元素指向 a[3]，即 40。故输出 4 40。"
    },
    {
      id: "cq-49",
      chapter: "scanf 缓冲区换行符陷阱",
      difficulty: "难题",
      stem: "某同学写了如下交互代码，在键盘输入 100 后按下回车，再打算输入字母 'A'，结果程序直接跳过字符输入并打印出换行，根本原因是？",
      code: `int n;
char ch;
scanf("%d", &n);
scanf("%c", &ch);
printf("n=%d, ch=[%c]\\n", n, ch);`,
      options: [
        "A. %c 格式符无法读取字母，只能读取数字字符",
        "B. scanf(\"%d\", &n) 执行完毕后会自动关闭标准输入流 stdin",
        "C. 变量 ch 未初始化导致编译器优化掉了第二次 scanf 调用",
        "D. scanf(\"%d\", &n) 将回车符 '\\n' 留在了输入缓冲区，%c 不会跳过空白字符，直接把 '\\n' 读给了 ch"
      ],
      answer: 3,
      explanation: "scanf(\"%d\", &n) 遇到非数字字符（此处为回车 '\\n'）就停止解析，并将 '\\n' 保留在 stdin 缓冲区中。与 %d/%s 不同，%c 格式符不会自动忽略前导空白符，导致第二次 scanf 直接读走残留的 '\\n'。修正方法：改为 scanf(\" %c\", &ch)（%c 前加一个空格跳过任意空白）。"
    },
    {
      id: "cq-50",
      chapter: "带参宏副作用求值",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define MAX(a, b) ((a) > (b) ? (a) : (b))
int main(void) {
    int x = 3, y = 5;
    int z = MAX(x++, ++y);
    printf("%d %d %d\\n", x, y, z);
    return 0;
}`,
      options: [
        "A. 4 6 6",
        "B. 4 7 7",
        "C. 5 6 6",
        "D. 3 7 7"
      ],
      answer: 1,
      explanation: "宏展开后为 ((x++) > (++y) ? (x++) : (++y))。先算条件：x++ 取 3（随后 x 变为 4），++y 先自增使 y 变为 6 再取 6；条件 3 > 6 为假。条件运算符 ? 处存在序列点，接着仅计算冒号右侧分支 (++y)，y 再次自增为 7 并赋给 z。最终 x=4, y=7, z=7，输出 4 7 7。"
    }
  ],
  essays: [
    {
      id: "ce-1",
      type: "代码与设计",
      chapter: "指针与二维数组传参",
      title: "指针交换 swap 与二维数组传参求最大值",
      prompt: "（1）编写函数 void swap(int *a, int *b) 实现两个整型变量交换，并解释为什么形参不能写成 int a, int b；\n（2）编写函数 int max2d(int (*p)[4], int rows) 求 rows×4 二维整型数组中的最大值，并说明为何形参中第二维列数 [4] 不能省略。",
      keywords: ["值传递 vs 指针传递", "解引用 *a/*b", "数组指针 int (*p)[4]", "行步长 4*sizeof(int)"],
      answer: "1. 指针交换函数：\nvoid swap(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}\n原因：C 语言严格采用值传递，若写 void swap(int a, int b)，仅交换栈帧内局部副本，不影响实参；传入地址并通过 * 解引用才能修改主调函数内存。\n\n2. 二维数组求最大值：\nint max2d(int (*p)[4], int rows) {\n    int mx = p[0][0];\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < 4; j++)\n            if (p[i][j] > mx) mx = p[i][j];\n    return mx;\n}\n原因：二维数组传参退化为指向首行的数组指针 int (*p)[4]，访问 p[i][j] 需计算地址 (char*)p + (i*4 + j)*sizeof(int)，省略列数编译器无法确定跨行步长。",
      tip: "常见失分点：把数组指针 int (*p)[4] 误写成指针数组 int *p[4]；或误用 int **p 接收二维数组（类型不兼容）！"
    },
    {
      id: "ce-2",
      type: "代码与设计",
      chapter: "字符串与指针",
      title: "手写字符串原地逆置与安全拷贝 my_strcpy",
      prompt: "不调用 <string.h> 库函数，使用指针分别实现：\n（1）void reverse_str(char *s)：原地逆置字符串 s；\n（2）char *my_strcpy(char *dst, const char *src)：将 src 拷贝至 dst 并返回 dst。",
      keywords: ["'\\0' 结束符", "双指针左右夹逼", "const char *src", "返回 dst 支持链式调用"],
      answer: "1. 原地逆置：\nvoid reverse_str(char *s) {\n    if (!s) return;\n    char *l = s, *r = s;\n    while (*r != '\\0') r++;\n    if (r == s) return;\n    r--; // 指向最后一个有效字符\n    while (l < r) {\n        char t = *l; *l++ = *r; *r-- = t;\n    }\n}\n\n2. 字符串拷贝：\nchar *my_strcpy(char *dst, const char *src) {\n    char *ret = dst;\n    while ((*dst++ = *src++) != '\\0');\n    return ret;\n}",
      tip: "写 reverse_str 千万记得空串判断（防止 r-- 越界到 s-1）；my_strcpy 必须把末尾 '\\0' 一并拷贝过去！"
    },
    {
      id: "ce-3",
      type: "计算证明",
      chapter: "结构体内存对齐",
      title: "64 位默认对齐 vs #pragma pack(4) 手算 sizeof",
      prompt: "给定结构体：\nstruct S { char a; double b; char c; int d; short e; };\n请分别计算在 64 位系统默认自然对齐与 #pragma pack(4) 条件下，每个成员的起始偏移量（offset）以及 sizeof(struct S)，并给出最优成员重排方案。",
      keywords: ["成员对齐规则", "整体对齐系数", "有效对齐=min(自然对齐,pack)", "按对齐值降序重排"],
      answer: "1. 64 位默认对齐（成员自然对齐：char=1, double=8, int=4, short=2，整体最大对齐=8）：\n- a(1B): off=0 (占 0)，填充 7B (1~7)\n- b(8B): off=8 (占 8~15)\n- c(1B): off=16 (占 16)，填充 3B (17~19)\n- d(4B): off=20 (占 20~23)\n- e(2B): off=24 (占 24~25)，尾部填充 6B (26~31) 使总大小为 8 的倍数\n→ sizeof(struct S) = 32 字节。\n\n2. #pragma pack(4)（double 有效对齐降为 min(8,4)=4，整体对齐=4）：\n- a: off=0，填 3B；b: off=4~11；c: off=12，填 3B；d: off=16~19；e: off=20~21，尾填 2B\n→ sizeof(struct S) = 24 字节。\n\n3. 最优重排（按对齐从大到小：double b; int d; short e; char a; char c;）：\n- b(0~7), d(8~11), e(12~13), a(14), c(15) → 仅占 16 字节（0 填充，省一半内存）！",
      tip: "可以用本网站「🧪 全科实验室 → C语言结构体内存对齐」亲自验证每一字节的 PAD 位置！"
    },
    {
      id: "ce-4",
      type: "代码与设计",
      chapter: "动态内存与单链表",
      title: "单链表尾插建表、按值删除与彻底释放",
      prompt: "定义结点 typedef struct Node { int val; struct Node *next; } Node;，请写出：\n（1）带头结点单链表的尾插法插入函数（O(1) 维护尾指针）；\n（2）安全释放整条链表的函数 free_list(Node *head)，避免访问已释放内存（Use-After-Free）。",
      keywords: ["malloc 判空", "尾指针 tail", "暂存 next 再 free", "防悬空指针置 NULL"],
      answer: "1. 尾插节点：\nNode *append(Node *tail, int x) {\n    Node *p = (Node *)malloc(sizeof(Node));\n    if (!p) return tail;\n    p->val = x; p->next = NULL;\n    tail->next = p;\n    return p; // 返回新尾指针\n}\n\n2. 安全释放链表：\nvoid free_list(Node *head) {\n    Node *cur = head;\n    while (cur != NULL) {\n        Node *nxt = cur->next; // 必须先保存 next！\n        free(cur);\n        cur = nxt;\n    }\n}\n调用后主调函数应将 head = NULL。",
      tip: "大题最常见扣分点：写成 for(p=head; p; p=p->next) free(p) —— free(p) 后再读 p->next 是严重的未定义行为！"
    },
    {
      id: "ce-5",
      type: "代码与设计",
      chapter: "递归与 static 作用域",
      title: "欧几里得最大公约数与 static 局部静态变量追踪",
      prompt: "（1）分别用递归和循环写出求正整数 a, b 最大公约数 gcd(a, b) 的 C 函数，并给出求最小公倍数 lcm(a, b) 的防溢出写法；\n（2）分析 static 局部变量与普通局部变量在存储区域、初始化次数和生命周期上的三大区别。",
      keywords: ["辗转相除法 a % b", "防溢出 a / gcd(a,b) * b", "静态数据区 .data/.bss", "仅首次初始化"],
      answer: "1. gcd 与防溢出 lcm：\nint gcd_rec(int a, int b) { return b == 0 ? a : gcd_rec(b, a % b); }\nint gcd_iter(int a, int b) {\n    while (b != 0) { int r = a % b; a = b; b = r; }\n    return a;\n}\nlong long lcm(long long a, long long b) {\n    return a / gcd_iter(a, b) * b; // 先除后乘防溢出！\n}\n\n2. static 局部变量 vs 普通局部变量：\n① 存储区：static 位于全局/静态数据区，普通变量位于函数栈区；\n② 初始化：static 仅在程序首次执行到定义处初始化一次（未显式初始化默认清零），普通变量每次调用重新创建且未初始化为随机垃圾值；\n③ 生命周期：static 贯穿整个程序运行期（但作用域仍限于函数内部），普通变量随函数返回立刻销毁。",
      tip: "算 lcm 一定要先写 a / gcd(a, b) * b 而不是 a * b / gcd(a, b)，ACM 和期末代码题都极看重防溢出意识！"
    },
    {
      id: "ce-6",
      type: "代码与设计",
      chapter: "结构体排序与文件 I/O",
      title: "学生成绩文件读写与冒泡/选择排序综合大题",
      prompt: "已知文本文件 score.txt 每行存有学生学号、姓名和 3 门课成绩（共 n≤100 人）。请写出核心 C 代码片段：读取全部数据、计算每人平均分、按平均分从高到低排序，并将结果写入 result.txt。",
      keywords: ["fopen 判空", "fscanf 返回值 == 5", "冒泡排序结构体交换", "fclose 关闭文件"],
      answer: "typedef struct { char id[16], name[32]; double s1, s2, s3, avg; } Stu;\n\nFILE *fin = fopen(\"score.txt\", \"r\");\nif (!fin) { perror(\"open score.txt\"); return 1; }\nStu a[100]; int n = 0;\nwhile (n < 100 && fscanf(fin, \"%15s %31s %lf %lf %lf\", a[n].id, a[n].name, &a[n].s1, &a[n].s2, &a[n].s3) == 5) {\n    a[n].avg = (a[n].s1 + a[n].s2 + a[n].s3) / 3.0;\n    n++;\n}\nfclose(fin);\n\nfor (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n        if (a[j].avg < a[j + 1].avg) {\n            Stu tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;\n        }\n\nFILE *fout = fopen(\"result.txt\", \"w\");\nif (!fout) return 1;\nfor (int i = 0; i < n; i++)\n    fprintf(fout, \"%s %s %.2f\\n\", a[i].id, a[i].name, a[i].avg);\nfclose(fout);",
      tip: "用 fscanf(...) == 5 控制循环，永远比 while(!feof(fin)) 更稳健，不会多读最后一行！"
    },
    {
      id: "ce-7",
      type: "代码与设计",
      chapter: "经典查找与边界分析",
      title: "非递归二分查找（防溢出中点）与循环不变量边界分析",
      prompt: "给定升序整型数组 a[0..n-1] 与目标值 target：\n（1）编写非递归二分查找函数 int binary_search(const int a[], int n, int target)，找到返回任意匹配下标，未找到返回 -1；\n（2）说明为何计算中点应写成 l + (r - l) / 2 而非 (l + r) / 2，并分析闭区间 [l, r] 写法中 while (l <= r)、l = mid + 1 与 r = mid - 1 三处边界条件若改错会引发什么问题。",
      keywords: ["闭区间 [l, r]", "l + (r - l) / 2 防溢出", "while (l <= r)", "O(log n) 时间复杂度"],
      answer: "1. 非递归二分查找实现：\nint binary_search(const int a[], int n, int target) {\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2; // 防止 l + r 超过 INT_MAX 溢出\n        if (a[mid] == target) return mid;\n        else if (a[mid] < target) l = mid + 1;\n        else r = mid - 1;\n    }\n    return -1;\n}\n\n2. 溢出来源与边界分析：\n- 防溢出：当数组极大且 l、r 均接近 INT_MAX/2 时，l + r 会发生有符号整型溢出变成负数，导致数组负下标越界；l + (r - l) / 2 在数学上等价且绝不会溢出。\n- while (l <= r)：闭区间 [l, r] 在 l == r 时仍含 1 个未检元素 a[l]；若误写为 l < r，会漏检单元素情形。\n- l = mid + 1 / r = mid - 1：已知 a[mid] != target，必须将 mid 排除出下一轮搜索区间；若误写为 l = mid 或 r = mid，在 l == r 或相邻区间时会陷入死循环。\n- 复杂度：每轮搜索区间至少减半，时间复杂度 O(log n)，辅助空间 O(1)。",
      tip: "闭区间 [0, n-1] 配 while(l <= r)、r = mid - 1；左闭右开 [0, n) 配 while(l < r)、r = mid。两种风格切勿混用！"
    },
    {
      id: "ce-8",
      type: "代码与设计",
      chapter: "字符串解析与安全输入",
      title: "整行文本字符分类统计与单词计数（fgets 实战）",
      prompt: "从标准输入读取一行不超过 255 字符的文本（可能包含前导空格、连续多个空格及标点），请编写核心 C 代码：\n（1）安全读取整行并剥离末尾可能存在的 '\\n'；\n（2）统计该行中英文字母、数字字符、空格及其他字符的个数；\n（3）用状态机（in_word 标志）准确统计该行中的英文单词个数（连续字母视作一个单词）。",
      keywords: ["fgets 安全读行", "strcspn 剥离 '\\n'", "isalpha / isdigit (unsigned char)", "in_word 状态机单词计数"],
      answer: "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[256];\n    if (!fgets(line, sizeof(line), stdin)) return 0;\n    line[strcspn(line, \"\\n\")] = '\\0'; // 去除末尾换行符\n\n    int letters = 0, digits = 0, spaces = 0, others = 0;\n    int words = 0, in_word = 0;\n\n    for (size_t i = 0; line[i] != '\\0'; i++) {\n        unsigned char ch = (unsigned char)line[i];\n        if (isalpha(ch)) {\n            letters++;\n            if (!in_word) { words++; in_word = 1; }\n        } else {\n            in_word = 0;\n            if (isdigit(ch)) digits++;\n            else if (ch == ' ') spaces++;\n            else others++;\n        }\n    }\n    printf(\"letters=%d digits=%d spaces=%d others=%d words=%d\\n\",\n           letters, digits, spaces, others, words);\n    return 0;\n}",
      tip: "调用 <ctype.h> 的 isalpha/isdigit 时先强转为 (unsigned char)，可避免负值 char 触发未定义行为；统计单词千万不要简单用“空格数 + 1”，连续空格或首尾空格都会算错！"
    },
    {
      id: "ce-9",
      type: "代码与设计",
      chapter: "二维数组与矩阵运算",
      title: "矩阵转置与矩阵乘法（二维数组传参规范 + 维度校验）",
      prompt: "给定最大维度 #define MAXN 50：\n（1）编写函数 void transpose(const int a[][MAXN], int b[][MAXN], int r, int c)，将 r×c 矩阵 a 转置存入 c×r 矩阵 b；\n（2）编写函数 int mat_mul(const int a[][MAXN], int r1, int c1, const int b[][MAXN], int r2, int c2, int res[][MAXN])，先校验能否相乘（不能则返回 0），合法时计算 res = a × b 并返回 1。",
      keywords: ["列宽 MAXN 不可省", "b[j][i] = a[i][j]", "维度匹配 c1 == r2", "三重循环累加前清零"],
      answer: "#define MAXN 50\n\n// 1. 矩阵转置：r x c -> c x r\nvoid transpose(const int a[][MAXN], int b[][MAXN], int r, int c) {\n    for (int i = 0; i < r; i++)\n        for (int j = 0; j < c; j++)\n            b[j][i] = a[i][j];\n}\n\n// 2. 矩阵乘法：(r1 x c1) * (r2 x c2) -> (r1 x c2)\nint mat_mul(const int a[][MAXN], int r1, int c1,\n            const int b[][MAXN], int r2, int c2,\n            int res[][MAXN]) {\n    if (c1 != r2 || r1 <= 0 || c1 <= 0 || c2 <= 0 ||\n        r1 > MAXN || c1 > MAXN || c2 > MAXN) {\n        return 0; // 维度不合法\n    }\n    for (int i = 0; i < r1; i++) {\n        for (int j = 0; j < c2; j++) {\n            int sum = 0; // 必须初始化累加器为 0！\n            for (int k = 0; k < c1; k++)\n                sum += a[i][k] * b[k][j];\n            res[i][j] = sum;\n        }\n    }\n    return 1;\n}",
      tip: "常见失分点：① 忘记检查 c1 == r2；② 直接 res[i][j] += ... 却未先将 res[i][j] 清零；③ 方阵原地转置时内层循环未写 j = i + 1 导致交换两次变回原样！"
    },
    {
      id: "ce-10",
      type: "代码与设计",
      chapter: "数论算法与循环综合",
      title: "质数判定（试除法与埃氏筛）及完数 / 水仙花数综合编程",
      prompt: "（1）写出高效试除法判质数函数 int is_prime(int n)（要求用 i <= n / i 或 i * i <= n 并处理 n < 2 边界）；\n（2）写出埃拉托斯特尼筛法函数，标记 [2, N] 内全部质数并简述其时间复杂度；\n（3）写出求 [100, 999] 内全部水仙花数（各位数字立方和等于本身）与 [2, 1000] 内完数（真因子之和等于本身）的核心逻辑。",
      keywords: ["n < 2 返回 0", "i <= n / i 防溢出", "埃氏筛从 i*i 开始标记", "真因子配对求和"],
      answer: "1. 试除法判质数（O(√n)）：\nint is_prime(int n) {\n    if (n < 2) return 0;\n    if (n == 2) return 1;\n    if (n % 2 == 0) return 0;\n    for (int i = 3; i <= n / i; i += 2) // i <= n/i 避免 i*i 溢出\n        if (n % i == 0) return 0;\n    return 1;\n}\n\n2. 埃氏筛（时间复杂度 O(n log log n)）：\nvoid sieve(int n, unsigned char is_p[]) {\n    for (int i = 0; i <= n; i++) is_p[i] = (i >= 2);\n    for (int i = 2; i <= n / i; i++) {\n        if (is_p[i]) {\n            for (int j = i * i; j <= n; j += i) // 小于 i*i 的合数已被更小质因子筛去\n                is_p[j] = 0;\n        }\n    }\n}\n\n3. 水仙花数与完数核心判断：\n// 水仙花数 (100~999)：153, 370, 371, 407\nint is_narcissistic(int x) {\n    int a = x / 100, b = (x / 10) % 10, c = x % 10;\n    return a*a*a + b*b*b + c*c*c == x;\n}\n// 完数 (如 6, 28, 496)：真因子累加\nint is_perfect(int x) {\n    if (x < 2) return 0;\n    int sum = 1;\n    for (int i = 2; i <= x / i; i++) {\n        if (x % i == 0) {\n            sum += i;\n            if (i != x / i) sum += x / i; // 完全平方数避免重复加\n        }\n    }\n    return sum == x;\n}",
      tip: "判质数最常扣分的是漏掉 n <= 1 返回 0；完数成对加因子 i 和 x/i 时，务必判断 i != x / i 防止平方根被加两次！"
    },
    {
      id: "ce-11",
      type: "代码与设计",
      chapter: "结构体与 qsort 函数指针回调",
      title: "利用 qsort 回调实现结构体数组多关键字排序",
      prompt: "定义学生结构体：\ntypedef struct { char id[16]; char name[32]; int math, eng, total; } Student;\n请编写符合标准库 <stdlib.h> 中 qsort 要求的比较函数 cmp_student，实现以下多关键字排序规则：\n① 第一关键字：按总分 total 降序排列；\n② 第二关键字：总分相同时按数学成绩 math 降序排列；\n③ 第三关键字：前两者均相同时按学号 id 字典序升序排列。\n并写出调用 qsort 的完整语句。",
      keywords: ["const void * 强转", "多级关键字依次比较", "降序 (b > a) - (b < a)", "strcmp 字典序升序"],
      answer: "#include <stdlib.h>\n#include <string.h>\n\ntypedef struct {\n    char id[16];\n    char name[32];\n    int math, eng, total;\n} Student;\n\nint cmp_student(const void *pa, const void *pb) {\n    const Student *a = (const Student *)pa;\n    const Student *b = (const Student *)pb;\n    // 1. 总分降序（b 大则 b 排前，返回正数）\n    if (a->total != b->total)\n        return (b->total > a->total) - (b->total < a->total);\n    // 2. 数学成绩降序\n    if (a->math != b->math)\n        return (b->math > a->math) - (b->math < a->math);\n    // 3. 学号字典序升序\n    return strcmp(a->id, b->id);\n}\n\n// 调用方式（假设数组 stu 有 n 名学生）：\n// qsort(stu, n, sizeof(stu[0]), cmp_student);",
      tip: "牢记 qsort 比较器语义：返回负值表示 a 排在 b 前面，返回正值表示 a 排在 b 后面！升序用 a 与 b 比（strcmp(a->id, b->id)），降序把 b 放前面即可。"
    },
    {
      id: "ce-12",
      type: "代码与设计",
      chapter: "单链表指针综合",
      title: "单链表原地反转（三指针迭代）与快慢指针找中间节点",
      prompt: "已知无头结点单链表定义 typedef struct Node { int val; struct Node *next; } Node;，请分别实现：\n（1）Node *reverse_list(Node *head)：仅用 O(1) 辅助空间、O(n) 时间原地反转单链表并返回新头指针；\n（2）Node *find_middle(Node *head)：仅遍历一趟找出链表的中间节点（偶数个节点时返回偏右的第二个中间节点），并简述双指针原理。",
      keywords: ["三指针 prev/cur/next", "先保存 nxt 再断链", "快慢指针 slow/fast", "O(n) 时间 O(1) 空间"],
      answer: "1. 三指针迭代原地反转：\nNode *reverse_list(Node *head) {\n    Node *prev = NULL;\n    Node *cur = head;\n    while (cur != NULL) {\n        Node *nxt = cur->next; // ① 先暂存后继节点，防止断链丢失\n        cur->next = prev;      // ② 翻转当前节点的指针方向\n        prev = cur;            // ③ prev 前移\n        cur = nxt;             // ④ cur 前移\n    }\n    return prev; // 循环结束时 cur==NULL，prev 即新表头\n}\n\n2. 快慢指针一趟找中点：\nNode *find_middle(Node *head) {\n    Node *slow = head, *fast = head;\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;       // 每次走 1 步\n        fast = fast->next->next; // 每次走 2 步\n    }\n    return slow;\n}\n原理：fast 的步速是 slow 的两倍。当 fast 到达表尾（NULL 或最后节点）时，slow 恰好走了链表总长的一半；若需在偶数长度时返回偏左的第一个中点，只需初始化 fast = head->next（先判 head != NULL）。",
      tip: "反转链表务必先保存 nxt = cur->next 再改 cur->next = prev；快慢指针循环条件必须先判 fast != NULL 再判 fast->next != NULL，利用 && 短路防止空指针解引用！"
    }
  ]
};
