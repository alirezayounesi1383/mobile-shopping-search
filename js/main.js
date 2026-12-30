import { selectCategory } from "./modules/category.js";
import { sortbtn } from "./modules/sort.js";
import { resize, loading, enter, showPannel, showsort } from "./modules/ui.js";

resize();
loading();
selectCategory();
enter();
showPannel();
showsort();
sortbtn()