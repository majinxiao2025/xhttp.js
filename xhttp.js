(function (w,d) {
    var ajax=function (object) {
        function http() {
            return XMLHttpRequest?new w.XMLHttpRequest():new ActiveXObject("Microsoft.XMLHTTP");
        };
        var http=http();
        http.onreadystatechange = function () {
            if (http.readyState === 4) {
                if ((http.status >= 200 && http.status < 300) || http.status === 304) {
                    if (typeof object.success === "function") {
                        object.success(!object.responseType||object.responseType.toLowerCase() === 'text' ? http.responseText : http.response,http)
                    }
                }else{
                    object.fail(http.status);
                }
            }
        };
        var type = object.type===undefined?'GET':object.type.toUpperCase();
        var data = "",i,url=object.url,timeout=object.timeout?object.timeout:30000;
        if (typeof object.data == "object") {
            for (i in object.data) {
                if (i === "POSTDATA") {
                    data = object.data[i]
                } else {
                    data += (data ? "&" : "") + encodeURIComponent(i) + "=" + encodeURIComponent(object.data[i]);
                }
            }
            if (type !== 'POST') {
                url = object.url + (data ? "?" + data : "");
            }
        }
        http.open(type, url, object.async!==undefined?object.async:true);
        http.responseType = object.responseType?object.responseType:"text";
        http.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        http.send(data);
        //自定义超时5s
        setTimeout(function () {
            TimeoutRequest();
        },timeout);
        function TimeoutRequest(){
            /*http.timeout=timeout;*/
            //为4时代表请求完成了
            if(http.readyState!==4){
                //关闭请求
                http.abort();
            }
        }

    };
    w.http=function(){};
    w.http.ajax=ajax;
})(window,document);


/**
使用方法

http.ajax({
        'url':'<?=$this->config->https->user?>bit_vip_do',
        'type':'post',
        'responseType':'json',
        'data':{
            bt:bt,
        },
        'success':function (json) {
            e.value = json.message;
            if(json.status){
                setTimeout(function(){location.reload()},1000)
            }
            else{
                alert(json.message)
            }
        },
        'fail':function () {
            alert('网络错误!')
        }
    });
*/
