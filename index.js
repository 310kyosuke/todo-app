const onClickAdd = () => {
  
  //テキストボックスの値を取得し初期化する
  const inputText = document.getElementById("add-text").value;
  document.getElementById("add-text").value = "";
  
  //li生成
  const li = document.createElement("li");
  
  //div生成
  const div = document.createElement("div");
  div.className = "list-row";
  
  //p生成
  const p = document.createElement("p");
  p.className = "todo-item";
  p.innerText = inputText;
  
  //button(完了)タグ生成
  const completeButtun = document.createElement("button");
  completeButtun.innerText = "完了"
  completeButtun.addEventListener("click", () => {
    //押された削除ボタンの親にあるliタグ配下の完了ボタンと削除ボタンを削除
    const moveTarget = completeButtun.closest("li");
    //削除ボタンの削除
    completeButtun.nextElementSibling.remove();
    //完了ボタンの削除
    completeButtun.remove();
    //戻すボタンを生成してdivタグ配下に設定
    const backButton = document.createElement("button");
    backButton.innerText ="戻す";
    moveTarget.firstElementChild.appendChild(backButton);
    //完了リストに移動
    document.getElementById("complete-list").appendChild(moveTarget);
  })
  
  //button(削除)タグ生成
  const deleteButtun = document.createElement("button");
  deleteButtun.innerText = "削除"
  deleteButtun.addEventListener("click", () => {
    //押された削除ボタンの親にあるliタグを未完了リストから削除
    const deleteTarget = deleteButtun.closest("li");
    document.getElementById("incomplete-list").removeChild(deleteTarget);
  })
  
  //liタグの子要素に各要素を設定
  div.appendChild(p);
  div.appendChild(completeButtun);
  div.appendChild(deleteButtun);
  li.appendChild(div);
  
  //未完了リストに追加
  document.getElementById("incomplete-list").appendChild(li);
}

document.getElementById("add-button").addEventListener("click", onClickAdd);
