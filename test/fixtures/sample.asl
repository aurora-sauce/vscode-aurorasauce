# 🍅 Aurora Sauce Language の動作確認用サンプル
# コメント中の { や add fake_var = 1 は無視されること

add flour = 200;
add eggs = 2;
add label = "recipe ignored_name # {";
add card = {"名前": "オーロラソース", "卵": eggs};

recipe pancake(flour, eggs) {
  add total = flour + eggs * 50;
  if total > 250 {
    say format("生地たっぷり（{}g）", total);
  } else {
    say "生地少なめ";
  }
  repeat 3 {
    say "かき混ぜる";
  }
  serve total;
}

try {
  say pancake(flour, eggs);
  say to_json_pretty(card, 2);
  say today();
} rescue err {
  say err;
}
